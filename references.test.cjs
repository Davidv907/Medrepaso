const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function render(text) {
  const element = tag => ({ tag, children: [], setAttribute(k, v) { this[k] = v; }, appendChild(child) { this.children.push(child); } });
  const window = {};
  const document = { createElement: element, createTextNode: value => ({ text: value }) };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'js/references.js'), 'utf8'), { window, document, URL });
  const container = element('p');
  window.MedRepasoReferences.render(container, text);
  return container.children;
}

test('la referencia mantiene su autor y crea enlaces web seguros', () => {
  const children = render('OpenStax §4.2 https://openstax.org/books/example Texto final');
  const link = children.find(c => c.tag === 'a');
  assert.equal(children[0].text, 'OpenStax §4.2 ');
  assert.equal(link.href, 'https://openstax.org/books/example');
  assert.equal(link.target, '_blank');
  assert.equal(link.rel, 'noopener noreferrer');
  assert.equal(children.at(-1).text, ' Texto final');
});

test('etiquetas y esquemas ejecutables permanecen como texto', () => {
  const text = '<img src=x onerror=alert(1)> javascript:alert(1)';
  const children = render(text);
  assert.equal(children.some(c => c.tag), false);
  assert.equal(children.map(c => c.text).join(''), text);
});
