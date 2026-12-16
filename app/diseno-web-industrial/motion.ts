export function conserveMotion() {
  const device = navigator as Navigator & {deviceMemory?:number; connection?:{saveData?:boolean}};
  return Boolean(device.connection?.saveData || (device.deviceMemory ?? 8)<=2 || (device.hardwareConcurrency || 8)<=2);
}
