/**
 * PaymentButton 組件
 * 客戶端支付按鈕，集成 Stripe.js
 * 支援台幣/港幣/美元，繁體中文介面
 */

'use client';

import { useState, useEffect } from 'react';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import { ProductCode, formatPrice, getAllProducts } from '@/lib/payment';

// ============================================
// 類型定義
// ============================================

interface PaymentButtonProps {
  productCode: ProductCode;
  currency?: 'TWD' | 'HKD' | 'USD';
  onSuccess?: (orderId: string) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

interface PaymentResponse {
  success: boolean;
  data?: {
    clientSecret: string;
    orderId: string;
  };
  error?: string;
  code?: string;
}

// ============================================
// Stripe 初始化
// ============================================

let stripePromise: Promise<Stripe | null> | null = null;

function getStripe(publishableKey: string): Promise<Stripe | null> {
  if (!stripePromise) {
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
}

// ============================================
// 主組件
// ============================================

export function PaymentButton({
  productCode,
  currency = 'TWD',
  onSuccess,
  onError,
  className = '',
  disabled = false,
  children,
}: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stripeInstance, setStripeInstance] = useState<Stripe | null>(null);

  // 獲取商品資訊
  const products = getAllProducts();
  const product = products.find((p) => p.code === productCode);

  // 1. 加載 Stripe.js
  useEffect(() => {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

    if (!publishableKey) {
      setError('支付系統未正確配置');
      return;
    }

    getStripe(publishableKey).then((stripe) => {
      if (stripe) {
        setStripeInstance(stripe);
      } else {
        setError('支付系統載入失敗');
      }
    });
  }, []);

  // 2. 處理支付點擊
  const handlePayment = async () => {
    // 清除之前的錯誤
    setError(null);

    // 驗證狀態
    if (!stripeInstance) {
      const errorMsg = '支付系統尚未就緒';
      setError(errorMsg);
      onError?.(errorMsg);
      return;
    }

    if (disabled || isLoading) {
      return;
    }

    setIsLoading(true);

    try {
      // 調用 API 創建支付意圖
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productCode,
          currency,
        }),
      });

      const result: PaymentResponse = await response.json();

      if (!result.success || !result.data?.clientSecret) {
        const errorMsg = result.error || '創建支付失敗';
        setError(errorMsg);
        onError?.(errorMsg);
        setIsLoading(false);
        return;
      }

      // 3. 使用 Stripe.js 確認支付
      const { error: stripeError, paymentIntent } = await stripeInstance.confirmPayment({
        clientSecret: result.data.clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/payment/success?orderId=${result.data.orderId}`,
          payment_method_data: {
            billing_details: {
              name: '命理學習會員',
            },
          },
        },
        redirect: 'if_required',
      });

      if (stripeError) {
        // 處理支付錯誤
        const errorMsg = stripeError.message || '支付失敗';
        setError(errorMsg);
        onError?.(errorMsg);
        setIsLoading(false);
        return;
      }

      // 4. 支付成功
      if (paymentIntent?.status === 'succeeded') {
        onSuccess?.(result.data.orderId);
        setIsLoading(false);
        // 可以在這裡重定向到成功頁面
        window.location.href = `/payment/success?orderId=${result.data.orderId}`;
      }
    } catch (err) {
      console.error('支付錯誤:', err);
      const errorMsg = '支付過程發生錯誤，請稍後再試';
      setError(errorMsg);
      onError?.(errorMsg);
      setIsLoading(false);
    }
  };

  // 5. 渲染按鈕
  const defaultButtonText = product
    ? `立即解鎖${product.name}（${formatPrice(
        currency === 'TWD' ? product.priceTWD :
        currency === 'HKD' ? product.priceHKD : product.priceUSD,
        currency
      )}）`
    : '立即購買';

  return (
    <div className="payment-button-container">
      <button
        onClick={handlePayment}
        disabled={disabled || isLoading || !stripeInstance}
        className={`
          payment-button
          inline-flex
          items-center
          justify-center
          px-6
          py-3
          border
          border-transparent
          text-base
          font-medium
          rounded-md
          shadow-sm
          text-white
          bg-gradient-to-r
          from-purple-600
          to-indigo-600
          hover:from-purple-700
          hover:to-indigo-700
          focus:outline-none
          focus:ring-2
          focus:ring-offset-2
          focus:ring-purple-500
          disabled:opacity-50
          disabled:cursor-not-allowed
          transition-all
          duration-200
          ${className}
        `}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            處理中...
          </>
        ) : (
          children || defaultButtonText
        )}
      </button>

      {/* 錯誤提示 */}
      {error && (
        <div className="mt-2 text-sm text-red-600 text-center">
          {error}
        </div>
      )}
    </div>
  );
}

// ============================================
// 預設導出
// ============================================

export default PaymentButton;
