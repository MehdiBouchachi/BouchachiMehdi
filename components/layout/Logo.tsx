/** Both files are small, so CSS picks the right one and nothing flashes on load. */
export default function Logo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG, nothing to optimise */}
      <img className="logo when-light" src="/brand/logo-dark.svg" width={162} height={28} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG, nothing to optimise */}
      <img className="logo when-dark" src="/brand/logo-light.svg" width={162} height={28} alt="" />
    </>
  );
}
