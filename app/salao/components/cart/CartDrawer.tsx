'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useDialogFocus } from '../ui/useDialogFocus';
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Store,
  Truck,
  ArrowRight,
  ShieldCheck,
  Check,
  MessageCircle,
  QrCode,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ease = [0.22, 1, 0.36, 1] as const;
const money = (n: number) => `R$ ${n.toFixed(2).replace('.', ',')}`;

export function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryMethod,
    setDeliveryMethod,
    shippingCost,
    finalTotal,
    cep,
    setCep,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao'>('pix');
  const [orderDone, setOrderDone] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setCheckoutStep('cart');
      setOrderDone(false);
      setPixCopied(false);
    }, 300);
  };

  // Focus moves into the drawer, Tab stays inside it, Escape closes it and focus returns.
  const drawerRef = useDialogFocus<HTMLElement>(isOpen, handleClose);

  const generateWhatsAppOrder = () => {
    const itemsText = items
      .map((item) => `• ${item.quantity}x ${item.product.name} (R$ ${item.product.price * item.quantity})`)
      .join('\n');

    // Plain text, encoded once: the "&" in the shop name must not cut the message short.
    const message = [
      '*Pedido Boutique de Produtos - Salão & Boutique*',
      '',
      '*Itens Escolhidos:*',
      itemsText,
      '',
      `*Subtotal:* R$ ${subtotal}`,
      `*Modalidade:* ${deliveryMethod === 'pickup' ? 'Retirada no Salão (Grátis)' : `Entrega Expressa (Frete R$ ${shippingCost})`}`,
      `*Total Final:* R$ ${finalTotal}`,
      '',
      'Gostaria de concluir meu pedido!',
    ].join('\n');

    window.open(
      `https://wa.me/5548999999999?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const ways = [
    {
      id: 'pickup' as const,
      icon: Store,
      title: 'Retirar no salão',
      sub: 'Pronto no mesmo dia para pedidos até as 18h',
      price: 'Grátis',
    },
    {
      id: 'shipping' as const,
      icon: Truck,
      title: 'Receber em casa',
      sub: subtotal > 250 ? 'Frete grátis nesta compra' : 'Entrega expressa',
      price: subtotal > 250 ? 'Grátis' : 'R$ 22,00',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Sacola de compras"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-y-0 right-0 flex w-full max-w-[500px] flex-col border-l border-plum-800 bg-deep text-mist shadow-[-30px_0_60px_rgba(0,0,0,.5)]"
          >
            {/* Cabeçalho */}
            <div className="flex items-center justify-between border-b border-plum-800 px-7 pb-5 pt-6">
              <div>
                <div className="mb-2 text-xs tracking-[0.3em] text-lilac">BOUTIQUE HOME CARE</div>
                <h2 className="font-display text-[26px] font-semibold leading-tight text-rose">
                  Sua sacola{' '}
                  <span className="text-base font-medium text-lilac">
                    ({items.reduce((a, i) => a + i.quantity, 0)})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar sacola"
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-plum-700 transition-colors hover:bg-white/10"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Conteúdo */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-7 py-2">
              {orderDone ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex flex-col items-center gap-4 py-10 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }}
                    className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-rose"
                  >
                    <Check className="h-9 w-9 text-ink" strokeWidth={2.4} />
                  </motion.span>
                  <h3 className="font-display text-3xl font-semibold text-paper">Pedido recebido!</h3>
                  <p className="max-w-xs text-sm leading-relaxed text-lilac-soft">
                    {deliveryMethod === 'pickup'
                      ? 'Seus produtos já estão separados na recepção do salão para retirada.'
                      : 'Estamos preparando o envio dos seus produtos. Você receberá o código de rastreio em breve.'}
                  </p>

                  {paymentMethod === 'pix' && (
                    <div className="w-full max-w-xs space-y-3 rounded-[6px] bg-plum-900 p-4 text-center">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-lilac">PIX copia e cola</span>
                      <div className="flex items-center justify-center rounded-[4px] bg-paper p-3">
                        <QrCode className="h-20 w-20 text-ink" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setPixCopied(true)}
                        className="min-h-11 w-full rounded-[3px] bg-rose text-xs font-semibold text-ink transition-colors hover:bg-blush"
                      >
                        {pixCopied ? 'Código copiado!' : 'Copiar código PIX'}
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      handleClose();
                    }}
                    className="mt-2 min-h-12 rounded-[4px] border border-rose px-8 text-sm font-semibold text-paper transition-colors hover:bg-white/10"
                  >
                    Continuar navegando
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full min-h-80 flex-col items-center justify-center gap-4 px-6 text-center">
                  <ShoppingBag className="h-16 w-16 text-rose" strokeWidth={1.2} aria-hidden="true" />
                  <h3 className="font-display text-[26px] font-semibold text-paper">Sua sacola está vazia</h3>
                  <p className="max-w-xs text-sm leading-relaxed text-lilac">
                    Escolha produtos da boutique para manter o resultado do salão em casa.
                  </p>
                  <a
                    href="#produtos"
                    onClick={handleClose}
                    className="mt-2 inline-flex min-h-12 items-center rounded-[4px] bg-rose px-8 text-sm font-semibold text-ink transition-colors hover:bg-blush"
                  >
                    Continuar comprando
                  </a>
                </div>
              ) : checkoutStep === 'cart' ? (
                <>
                  <ul>
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.product.id}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="overflow-hidden"
                        >
                          <div className="flex gap-4 border-b border-plum-800 py-5">
                            <div className="relative h-24 w-[84px] shrink-0 overflow-hidden rounded-[4px] bg-[radial-gradient(circle_at_50%_30%,#3b2350,#0c0420)]">
                              <Image src={item.product.imageUrl} alt={item.product.name} fill sizes="84px" className="object-contain p-2" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                              <div className="flex justify-between gap-3">
                                <h3 className="font-display text-[17px] font-semibold leading-tight text-paper">{item.product.name}</h3>
                                <span className="whitespace-nowrap text-[15px] font-semibold text-rose">
                                  {money(item.product.price * item.quantity)}
                                </span>
                              </div>
                              <span className="text-xs text-[#a08ca6]">
                                {item.product.volume} · {money(item.product.price)} cada
                              </span>
                              <div className="mt-auto flex items-center justify-between">
                                <div className="flex items-center rounded-[4px] border border-plum-700">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                    aria-label="Diminuir quantidade"
                                    className="flex h-11 w-11 items-center justify-center rounded-[3px] transition-colors hover:bg-plum-800"
                                  >
                                    <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
                                  </button>
                                  <span className="min-w-6 text-center text-[15px] font-semibold" aria-live="polite">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                    aria-label="Aumentar quantidade"
                                    className="flex h-11 w-11 items-center justify-center rounded-[3px] transition-colors hover:bg-plum-800"
                                  >
                                    <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="flex min-h-11 items-center text-xs text-lilac underline transition-colors hover:text-paper"
                                >
                                  Remover
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  <div className="pb-4 pt-6">
                    <div className="mb-3 text-xs tracking-[0.18em] text-lilac">COMO VOCÊ QUER RECEBER</div>
                    <div className="flex flex-col gap-2.5">
                      {ways.map((w) => {
                        const on = deliveryMethod === w.id;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setDeliveryMethod(w.id)}
                            className={`flex items-center gap-3.5 rounded-[4px] border-[1.5px] p-3.5 text-left transition-colors ${
                              on ? 'border-rose bg-plum-900' : 'border-plum-800 hover:border-rose'
                            }`}
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-rose">
                              <span className={`h-2.5 w-2.5 rounded-full bg-rose transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} />
                            </span>
                            <w.icon className="h-4 w-4 shrink-0 text-rose" aria-hidden="true" />
                            <span className="flex-1">
                              <span className="block text-sm font-semibold text-paper">{w.title}</span>
                              <span className="mt-0.5 block text-xs text-lilac">{w.sub}</span>
                            </span>
                            <span className="text-xs font-semibold text-rose">{w.price}</span>
                          </button>
                        );
                      })}
                    </div>

                    {deliveryMethod === 'shipping' && (
                      <label className="mt-3 block">
                        <span className="mb-1.5 block text-xs text-lilac">CEP para entrega</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="00000-000"
                          maxLength={9}
                          value={cep}
                          onChange={(e) => setCep(e.target.value)}
                          className="min-h-12 w-full rounded-[4px] border border-plum-700 bg-ink px-4 text-sm text-paper placeholder:text-[#a08ca6] focus:outline-2 focus:outline-rose"
                        />
                      </label>
                    )}
                  </div>
                </>
              ) : (
                <div className="space-y-4 py-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-paper">Finalização de pagamento</h3>
                    <p className="mt-1 text-xs text-lilac">Escolha como prefere pagar seus produtos:</p>
                  </div>
                  <div className="space-y-2.5" role="radiogroup" aria-label="Forma de pagamento">
                    {[
                      { id: 'pix' as const, icon: QrCode, title: 'PIX instantâneo', sub: 'Aprovação imediata' },
                      { id: 'cartao' as const, icon: ShieldCheck, title: 'Cartão de crédito', sub: 'Até 3x sem juros' },
                    ].map((m) => {
                      const on = paymentMethod === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => setPaymentMethod(m.id)}
                          className={`flex w-full items-center gap-3.5 rounded-[4px] border-[1.5px] p-4 text-left transition-colors ${
                            on ? 'border-rose bg-plum-900' : 'border-plum-800 hover:border-rose'
                          }`}
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-rose">
                            <span className={`h-2.5 w-2.5 rounded-full bg-rose transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} />
                          </span>
                          <m.icon className="h-4 w-4 shrink-0 text-rose" aria-hidden="true" />
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-paper">{m.title}</span>
                            <span className="mt-0.5 block text-xs text-lilac">{m.sub}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Rodapé */}
            {items.length > 0 && !orderDone && (
              <div className="border-t border-plum-800 bg-ink px-7 pb-7 pt-5">
                <div className="flex flex-col gap-2 text-sm text-lilac-soft">
                  <div className="flex justify-between">
                    <span>Subtotal de produtos</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{deliveryMethod === 'pickup' ? 'Retirada no salão' : 'Entrega em casa'}</span>
                    <span className="font-semibold text-rose">{shippingCost === 0 ? 'Grátis' : money(shippingCost)}</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-[15px] text-paper">Total da compra</span>
                    <motion.span
                      key={finalTotal}
                      initial={{ opacity: 0.4, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-3xl font-semibold text-paper"
                    >
                      {money(finalTotal)}
                    </motion.span>
                  </div>
                </div>

                {checkoutStep === 'cart' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('payment')}
                      className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[4px] bg-rose text-[15px] font-semibold text-ink transition-colors hover:bg-blush"
                    >
                      Finalizar pedido online
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={generateWhatsAppOrder}
                      className="mt-2.5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-rose text-sm font-semibold text-paper transition-colors hover:bg-white/10"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Pedir e tirar dúvidas pelo WhatsApp
                    </button>
                  </>
                ) : (
                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="min-h-[52px] rounded-[4px] px-6 text-sm font-semibold text-lilac-soft transition-colors hover:bg-white/10"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderDone(true)}
                      className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[4px] bg-rose text-[15px] font-semibold text-ink transition-colors hover:bg-blush"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Pagar {money(finalTotal)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
