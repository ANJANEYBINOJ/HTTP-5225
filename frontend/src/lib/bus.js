const bus = new EventTarget();

export const on = (type, handler) => {
  bus.addEventListener(type, handler);
  return () => bus.removeEventListener(type, handler);
};
export const emit = (type, detail) => bus.dispatchEvent(new CustomEvent(type, { detail }));

export default bus;
