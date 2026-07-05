import React from 'react';
import { useStore } from '../context/StoreContext';
import { ClipboardList, MapPin, Truck, Phone, CheckCircle, Package, Smile, RefreshCw, MessageSquare } from 'lucide-react';
import { OrderStatus } from '../types';

export const OrderTrackingView: React.FC = () => {
  const {
    activeTrackingOrder,
    updateOrderStatus,
    language,
    setScreen,
    t,
  } = useStore();

  if (!activeTrackingOrder) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 space-y-4">
        <span className="text-6xl animate-pulse">🚚</span>
        <h3 className="font-extrabold text-lg text-zinc-800 dark:text-zinc-200 mt-4">No Active Deliveries</h3>
        <p className="text-zinc-500 mt-2 text-xs leading-relaxed">
          You don't have any active orders currently in delivery tracking. You can check previous orders in your profile.
        </p>
        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => setScreen('dashboard')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-xs"
          >
            Check Order History 📋
          </button>
          <button
            onClick={() => setScreen('home')}
            className="px-5 py-2.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-extrabold text-xs rounded-xl transition-all cursor-pointer"
          >
            Go to Store 🥦
          </button>
        </div>
      </div>
    );
  }

  const order = activeTrackingOrder;

  // Stages definition
  const stages: { status: OrderStatus; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      status: 'received',
      label: 'Order Received',
      desc: 'Our farm node has accepted your request',
      icon: <ClipboardList size={16} />,
    },
    {
      status: 'packed',
      label: 'Freshly Packed',
      desc: 'Vegetables sorted and packaged under ozone sanitization',
      icon: <Package size={16} />,
    },
    {
      status: 'out_for_delivery',
      label: 'Out for Delivery',
      desc: 'Agri-courier partner dispatched with active cooling box',
      icon: <Truck size={16} />,
    },
    {
      status: 'delivered',
      label: 'Delivered',
      desc: 'Order handed over safely at your doorstep',
      icon: <CheckCircle size={16} />,
    },
  ];

  const getStageIndex = (status: OrderStatus) => {
    if (status === 'pending' || status === 'accepted' || status === 'received') return 0;
    if (status === 'packed') return 1;
    if (status === 'out_for_delivery') return 2;
    if (status === 'delivered') return 3;
    return -1;
  };

  const activeIndex = getStageIndex(order.status);

  // Manual status simulation helper
  const handleSimulateNextStage = () => {
    let next: OrderStatus = 'pending';
    if (order.status === 'pending') next = 'accepted';
    else if (order.status === 'accepted' || order.status === 'received') next = 'packed';
    else if (order.status === 'packed') next = 'out_for_delivery';
    else if (order.status === 'out_for_delivery') next = 'delivered';
    else return;

    updateOrderStatus(order.id, next);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Visual ETA Banner */}
      <div className="bg-emerald-600 dark:bg-emerald-800 rounded-3xl p-6 text-white text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 shadow-md transition-colors duration-200">
        <div>
          <span className="text-[10px] tracking-widest uppercase font-mono bg-white/20 px-2.5 py-1 rounded">
            {t('orderTracking')}
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-sans mt-2">
            {order.status === 'delivered' ? 'Veggie Box Delivered!' : 'Arriving in 35 Mins'}
          </h2>
          <p className="text-xs text-emerald-100 font-mono mt-1 uppercase">
            Order Reference: {order.id} • Method: {order.paymentMethod.toUpperCase()}
          </p>
        </div>
        <div className="flex items-center space-x-1 bg-white/10 px-4 py-2.5 rounded-2xl border border-white/10 text-xs">
          <Truck size={16} className="text-emerald-200" />
          <span>Status: <b>{order.status.replace(/_/g, ' ').toUpperCase()}</b></span>
        </div>
      </div>

      {/* Manual progression simulator warning box */}
      {order.status !== 'delivered' && (
        <div className="bg-amber-50 dark:bg-zinc-800/20 border border-amber-200 dark:border-zinc-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <RefreshCw size={16} className="text-amber-600 animate-spin" />
            <span className="text-zinc-600 dark:text-zinc-300">
              <b>Live Demo Simulation:</b> Order status automatically updates every 45s, or you can skip!
            </span>
          </div>
          <button
            id="simulate-next-stage-btn"
            onClick={handleSimulateNextStage}
            className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold px-4 py-2 rounded-xl text-[10px] uppercase font-mono cursor-pointer transition-transform active:scale-95 shadow-xs"
          >
            Advance Stage ➔
          </button>
        </div>
      )}

      {/* Main Grid: Tracking Timeline vs Partner details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Timeline Column */}
        <div className="md:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-6">
          <h3 className="text-sm font-black uppercase text-zinc-700 dark:text-zinc-300 font-mono border-b border-zinc-100 dark:border-zinc-800 pb-3">
            📅 Timeline Milestones
          </h3>

          <div className="relative pl-6 space-y-6">
            {/* Thread line connecting milestones */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-zinc-200 dark:bg-zinc-800" />

            {/* Completed fill thread */}
            <div
              className="absolute left-[11px] top-2 w-0.5 bg-emerald-600 transition-all duration-500"
              style={{
                height: `${(activeIndex / (stages.length - 1)) * 100}%`,
                maxHeight: 'calc(100% - 16px)',
              }}
            />

            {stages.map((stage, idx) => {
              const isCompleted = idx <= activeIndex;
              const isActive = idx === activeIndex;

              return (
                <div
                  key={stage.status}
                  id={`tracking-stage-${stage.status}`}
                  className={`relative flex items-start space-x-4 transition-all duration-300 ${
                    isCompleted ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  {/* Status Circle Node */}
                  <div
                    className={`absolute left-[-21px] w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 z-10 ${
                      isActive
                        ? 'bg-emerald-600 border-emerald-500 text-white animate-pulse shadow-md'
                        : isCompleted
                        ? 'bg-emerald-100 border-emerald-600 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-750 text-zinc-400'
                    }`}
                  >
                    {isCompleted ? <span className="text-[10px]">✓</span> : <span className="text-[10px] font-mono">{idx + 1}</span>}
                  </div>

                  {/* Stage description Texts */}
                  <div className="pl-2">
                    <h4
                      className={`text-xs font-black font-mono uppercase tracking-wider ${
                        isActive
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : isCompleted
                          ? 'text-zinc-800 dark:text-zinc-200'
                          : 'text-zinc-400'
                      }`}
                    >
                      {stage.label}
                    </h4>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans mt-0.5 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deliver partner & Map Column */}
        <div className="md:col-span-5 space-y-6">
          {/* Live Delivery Partner details */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 shadow-xs text-center space-y-4">
            <h3 className="text-xs font-black uppercase text-zinc-500 font-mono tracking-wider">
              {t('partnerDetails')}
            </h3>

            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img
                  src={order.deliveryPartner?.avatar}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 font-sans mt-3">
                {order.deliveryPartner?.name}
              </h4>
              <p className="text-[10px] text-zinc-400 uppercase font-mono tracking-wide">
                Verified Agri-Courier Agent
              </p>
            </div>

            <div className="flex gap-2">
              <a
                href={`tel:${order.deliveryPartner?.phone}`}
                className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 p-2 rounded-xl text-xs font-bold text-zinc-700 dark:text-zinc-200 transition-colors flex items-center justify-center space-x-1"
              >
                <Phone size={12} />
                <span>Call Courier</span>
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-600 hover:text-white text-emerald-700 dark:text-emerald-400 p-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1"
              >
                <MessageSquare size={12} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Animated Route simulation */}
          <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 relative overflow-hidden h-44 flex flex-col justify-between">
            <span className="text-[9px] uppercase font-mono text-zinc-400 tracking-wider">
              🚚 Live Courier Route simulation
            </span>

            {/* Faux Route lines */}
            <div className="absolute inset-x-8 top-1/2 h-0.5 bg-dashed bg-zinc-300 dark:bg-zinc-800" />

            {/* Courier bike motion marker */}
            <div
              className="absolute top-1/2 -mt-4 text-xl transition-all duration-1000 ease-linear"
              style={{
                left: `${15 + (activeIndex / stages.length) * 65}%`,
              }}
            >
              🏍️
            </div>

            {/* Pins */}
            <div className="flex justify-between items-center text-xs z-10 px-2">
              <div className="flex flex-col items-center">
                <span className="text-lg">🌾</span>
                <span className="text-[9px] font-mono text-zinc-500">Agri Node</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-lg">🏡</span>
                <span className="text-[9px] font-mono text-zinc-500">My House</span>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-zinc-900/80 p-2 rounded-xl text-[9px] font-sans text-zinc-500">
              📍 Destination: {order.address.text.split(' - ')[0]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
