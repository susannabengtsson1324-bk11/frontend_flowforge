/* An abbreviation with its full form.
   The title appears only on mouse hover, so also write the full form
   in the text the first time: "net present value (NPV)". */
export default function Abbr({ title, children, ...props }) {
  return (
    <abbr title={title} {...props}>
      {children}
    </abbr>
  );
}
