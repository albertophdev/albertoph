import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

// Construir nodos en lugar de interpolar HTML con texto del autor.
const element = (hName, children, hProperties = {}) => ({
  type: 'paragraph',
  data: { hName, hProperties },
  children: typeof children === 'string' ? [{ type: 'text', value: children }] : children,
});

export const editorial = {
  name: 'editorial',
  heading(node, { fileURL }) {
    const path = fileURL?.pathname ?? '';
    const nested = /\/(experience|now)\/[^/]+\.md$|\/pages\/(home|experience|homelab)\.md$/.test(path);
    const last = node.children.at(-1);
    const anchor = last?.type === 'text' && last.value.match(/ \{#([a-z][a-z0-9-]*)\}$/);
    if (!anchor && !nested) return;
    if (anchor) {
      node.children = [
        ...node.children.slice(0, -1),
        { type: 'text', value: last.value.slice(0, anchor.index) },
      ];
      node.data = { hProperties: { id: anchor[1] } };
    }
    if (nested) node.depth = Math.min(6, node.depth + 1);
    return { type: 'heading', depth: node.depth, children: node.children, data: node.data };
  },
  containerDirective(node, { fileURL }) {
    const fail = (message) => {
      throw Error(fileURL.pathname + ' · :::' + node.name + ' · ' + message);
    };
    const children = [...node.children];
    const label = children[0]?.data?.directiveLabel ? children.shift().children : null;
    if (node.name === 'details') {
      if (!label?.length || !children.length) fail('Falta el título o el contenido');
      return {
        type: 'blockquote',
        data: {
          hName: 'details',
          hProperties: /\/(experience\/[^/]+|pages\/experience)\.md$/.test(fileURL.pathname)
            ? { open: true }
            : {},
        },
        children: [element('summary', label), ...children],
      };
    }
    if (node.name !== 'comparison') fail('Bloque desconocido');
    const [body] = children;
    if (
      children.length !== 1 ||
      body.type !== 'paragraph' ||
      body.children.length !== 1 ||
      body.children[0].type !== 'text'
    )
      fail('Se esperan before, after y unit');
    let values;
    try {
      values = parse(body.children[0].value, { maxAliasCount: 0 });
    } catch (error) {
      fail(error.message);
    }
    const { before, after, unit } = values ?? {};
    if (
      ![before, after].every((v) => Number.isFinite(v) && v >= 0) ||
      Math.max(before, after) === 0 ||
      typeof unit !== 'string' ||
      !unit.trim()
    )
      fail('Usa before y after no negativos, al menos uno positivo, y una unidad de texto');
    const labels = parse(readFileSync(new URL('../global.yaml', fileURL), 'utf8'));
    const bars = [before, after].map((value, index) =>
      element(
        'div',
        [
          element('span', index ? labels.after : labels.before),
          element('i', [], {
            'aria-hidden': 'true',
            style: 'width:' + (value / Math.max(before, after)) * 100 + '%',
          }),
          element('b', value + ' ' + unit),
        ],
        { className: ['measure'] },
      ),
    );
    return element(
      'figure',
      [...(label ? [element('figcaption', label, { className: ['meta'] })] : []), ...bars],
      { className: ['comparison'] },
    );
  },
};
