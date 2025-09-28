// 响应式工具函数
export const breakpoints = {
  xs: 480,
  sm: 768,
  md: 1024,
  lg: 1280,
  xl: 1920,
};

// 检测设备类型
export const getDeviceType = () => {
  const width = window.innerWidth;

  if (width < breakpoints.sm) return "mobile";
  if (width < breakpoints.md) return "tablet";
  if (width < breakpoints.lg) return "desktop";
  return "large";
};

// 检测是否为移动设备
export const isMobile = () => {
  return window.innerWidth < breakpoints.sm;
};

// 检测是否为触摸设备
export const isTouchDevice = () => {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

// 响应式监听器
export const useResponsive = () => {
  const { ref, onMounted, onUnmounted } = require("vue");

  const deviceType = ref(getDeviceType());
  const isMobileDevice = ref(isMobile());
  const isTouch = ref(isTouchDevice());

  const updateDeviceInfo = () => {
    deviceType.value = getDeviceType();
    isMobileDevice.value = isMobile();
    isTouch.value = isTouchDevice();
  };

  onMounted(() => {
    window.addEventListener("resize", updateDeviceInfo);
  });

  onUnmounted(() => {
    window.removeEventListener("resize", updateDeviceInfo);
  });

  return {
    deviceType,
    isMobileDevice,
    isTouch,
  };
};

// CSS媒体查询工具
export const mediaQueries = {
  mobile: `@media (max-width: ${breakpoints.sm - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.md - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.md}px)`,
  large: `@media (min-width: ${breakpoints.lg}px)`,
};
