// The slider over two aligned pictures: moves the line where one gives way to the other.
document.querySelectorAll<HTMLElement>('.cmp').forEach((el) => {
  const range = el.querySelector('input')!;
  const move = () => el.style.setProperty('--at', `${range.value}%`);
  range.addEventListener('input', move);
  move(); // the browser may restore an earlier position
});
