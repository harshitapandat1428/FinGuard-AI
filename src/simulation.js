export const serviceSeeds = [
  { id:'payment', name:'Payment API', base:1.2, volume:12480, latency:142, icon:'credit' },
  { id:'login', name:'Login Service', base:0.8, volume:8320, latency:96, icon:'login' },
  { id:'transaction', name:'Transaction Service', base:1.6, volume:9680, latency:178, icon:'transfer' },
  { id:'notification', name:'Notification Service', base:0.5, volume:6210, latency:84, icon:'bell' },
];
export const statusFor = rate => rate >= 10 ? 'High Risk' : rate >= 3 ? 'Warning' : 'Healthy';
const jitter = (n, seed) => Math.sin(n * 1.71 + seed * 4.3) * 0.31 + Math.cos(n * .63 + seed) * 0.17;
export function initialServices() { return serviceSeeds.map((s,i)=>({ ...s, rate:+Math.max(.2,s.base+jitter(i+2,i)).toFixed(1), latency:s.latency, status:'Healthy' })); }
export function makeHistory(services) {
  const baseline = services.find(service => service.id === 'payment').rate;
  return Array.from({ length: 30 }, (_, i) => {
    const value = +Math.max(.2, Math.min(2.4, baseline + Math.sin(i * .53) * .2 + Math.cos(i * .27) * .1)).toFixed(1);
    return { tick: i + 1, label: `T-${29 - i}`, rate: value, payment: i === 29 ? baseline : value };
  });
}
export function nextServices(services, scenario, tick) {
  return services.map((s,i)=>{
    let rate;
    if(scenario==='risk') rate=s.id==='payment' ? Math.min(18,1.2+tick*2.2) : Math.max(.3,s.base+jitter(tick,i)*.35);
    else if(scenario==='recovery') rate=s.id==='payment' ? Math.max(1.2,s.rate-2.35) : Math.max(.3,s.base+jitter(tick,i)*.35);
    else rate=Math.max(.2,Math.min(2.4,s.base+jitter(tick,i)));
    const latency=s.id==='payment' && (scenario==='risk'||scenario==='recovery') ? Math.round(142+Math.max(0,rate-1.2)*31) : s.latency;
    return { ...s, rate:+rate.toFixed(1), latency, status:statusFor(rate) };
  });
}
export function makeAlert(now, paymentService) { return { id:`alert-${now.getTime()}`, severity:'High', service:'Payment API', serviceId:'payment', title:'Payment failure rate above threshold', observed:new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit'}).format(now), from:'1.2%', to:`${paymentService.rate.toFixed(1)}%`, latencyFrom:142, latencyTo:paymentService.latency, threshold:'10% failure rate', status:'Active', acknowledged:false, created:now.getTime(), explanation:'The Payment API failure rate rose sharply while other monitored services remained near their healthy baselines. This pattern may affect payment completion and warrants an operations review.' }; }

