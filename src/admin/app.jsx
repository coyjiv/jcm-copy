// Use the Content Manager layout hook so existing saved views also get the
// two button destinations side by side. Keep Strapi's field metadata and RBAC.
function arrangeButtonFields(view) {
  const uid = 'atoms.read-more';
  const component = view.layout.components[uid];
  if (!component) return view;
  const fields = component.layout.flat();
  const link = fields.find(field => field.name === 'link');
  const page = fields.find(field => field.name === 'page');
  if (!link || !page) return view;
  const rows = component.layout.map(row => row.filter(field => field !== link && field !== page)).filter(row => row.length);
  const layout = [...rows, [{ ...link, size: 6 }, { ...page, size: 6 }]];
  return { ...view, layout: { ...view.layout, components: {
    ...view.layout.components, [uid]: { ...component, layout },
  } } };
}

export default {
  register(app) {
    app.registerHook('Admin/CM/pages/EditView/mutate-edit-view-layout', arrangeButtonFields);
  },
};
