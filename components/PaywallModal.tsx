/**
 * PaywallModal 組件
 * 付費牆彈窗，當用戶嘗試訪問付費內容時顯示
 * 整合 PaymentButton，支持繁體中文
 */

'use client';

import { useState } from 'react';
import { XIcon, LockIcon } from 'lucide-react';
import PaymentButton from './PaymentButton';
import { ProductCode, getProductInfo, formatPrice } from '@/lib/payment';

// ============================================
// 類型定義
// ============================================

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  productCode: ProductCode;
  currency?: 'TWD' | 'HKD' | 'USD';
  title?: string;
  description?: string;
}

// ============================================
// 主組件
// ============================================

export function PaywallModal({
  isOpen,
  onClose,
  productCode,
  currency = 'TWD',
  title,
  description,
}: PaywallModalProps) {
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  // 獲取商品資訊
  const product = getProductInfo(productCode);

  if (!product) {
    return null;
  }

  // 處理支付成功
  const handlePaymentSuccess = (orderId: string) => {
    setPaymentStatus('success');
    // 2秒後關閉彈窗並刷新頁面
    setTimeout(() => {
      onClose();
      window.location.reload();
    }, 2000);
  };

  // 處理支付錯誤
  const handlePaymentError = (error: string) => {
    console.error('支付失敗:', error);
  };

  // 如果彈窗未開啟，不渲染
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* 背景遮罩 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* 彈窗內容 */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          {/* 關閉按鈕 */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 transition-colors"
            aria-label="關閉"
          >
            <XIcon className="h-6 w-6" />
          </button>

          {/* 鎖定圖示 */}
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full p-4">
              <LockIcon className="h-8 w-8 text-purple-600" />
            </div>
          </div>

          {/* 標題 */}
          <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
            {title || '解鎖付費內容'}
          </h3>

          {/* 描述 */}
          <p className="text-gray-600 text-center mb-6">
            {description || '此功能需要付費後才能使用，立即解鎖獲得完整體驗！'}
          </p>

          {/* 商品資訊 */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-gray-900 mb-1">{product.name}</h4>
            <p className="text-sm text-gray-600 mb-3">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">價格：</span>
              <span className="text-lg font-bold text-purple-600">
                {formatPrice(
                  currency === 'TWD' ? product.priceTWD :
                  currency === 'HKD' ? product.priceHKD : product.priceUSD,
                  currency
                )}
              </span>
            </div>
          </div>

          {/* 支付狀態 */}
          {paymentStatus === 'processing' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-blue-800 text-center font-medium">
                支付處理中，請稍候...
              </p>
            </div>
          )}

          {paymentStatus === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-green-800 text-center font-medium">
                ✓ 支付成功！正在跳轉...
              </p>
            </div>
          )}

          {/* 支付按鈕 */}
          {paymentStatus === 'idle' && (
            <PaymentButton
              productCode={productCode}
              currency={currency}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
              className="w-full"
            >
              立即解鎖{product.name}（{formatPrice(
                currency === 'TWD' ? product.priceTWD :
                currency === 'HKD' ? product.priceHKD : product.priceUSD,
                currency
              )}）
            </PaymentButton>
          )}

          {/* 安全提示 */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              🔒 支付由 Stripe 加密保護，安全可靠
            </p>
            <p className="text-xs text-gray-500 mt-1">
              支援信用卡、Apple Pay、Google Pay 等多種支付方式
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// 付費牆 Hook
// ============================================

/**
 * 用於在組件中快速實現付費牆邏輯
 *
 * 使用範例：
 * ```
 * const { showPaywall, PaywallComponent } = usePaywall();
 *
 * const handleUnlock = () => {
 *   showPaywall('BAZI_FUTURE');
 * };
 *
 * return (
 *   <>
 *     <button onClick={handleUnlock}>解鎖詳細內容</button>
 *     <PaywallComponent />
 *   </>
 * );
 * ```
 */

export function usePaywall() {
  const [isOpen, setIsOpen] = useState(false);
  const [productCode, setProductCode] = useState<ProductCode>('BAZI_FUTURE');

  const showPaywall = (code: ProductCode) => {
    setProductCode(code);
    setIsOpen(true);
  };

  const hidePaywall = () => {
    setIsOpen(false);
  };

  const PaywallComponent = () => (
    <PaywallModal
      isOpen={isOpen}
      onClose={hidePaywall}
      productCode={productCode}
    />
  );

  return {
    showPaywall,
    hidePaywall,
    PaywallComponent,
  };
}

// ============================================
// 預設導出
// ============================================

export default PaywallModal;
