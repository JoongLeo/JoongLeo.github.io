let chinese = false;
try {
  chinese = localStorage.getItem('language') === 'zh-CN';
  if (localStorage.getItem('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch {}

const copy = document.querySelector('button');
const entry = document.querySelector('pre');
if (chinese) {
  document.documentElement.lang = 'zh-CN';
  document.title = document.title.replace('Jihong Li', '李季鸿');
  document.querySelector('main a').textContent = '← 返回论文列表';
  copy.textContent = '复制 BibTeX';
}
entry.lang = 'en';
const label = copy.textContent;
let resetTimer;
copy.setAttribute('aria-live', 'polite');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(entry.textContent);
    copy.textContent = chinese ? '已复制' : 'Copied!';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(entry);
    copy.textContent = chinese ? '已选中，请手动复制' : 'Selected — copy manually';
  }
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => { copy.textContent = label; }, 2400);
});
