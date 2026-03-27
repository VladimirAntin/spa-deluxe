import {FC, memo} from 'react';

// Spa Deluxe — lotus flower logo
const LogoIcon: FC<Icon> = ({width = 40, height = 40, className}) => (
  <svg
    width={width}
    height={height}
    viewBox={"0 0 24 24"}
    fill={"none"}
    xmlns={"http://www.w3.org/2000/svg"}
    className={className}>
    <g
      stroke={"currentColor"}
      strokeWidth={"1.4"}
      strokeLinecap={"round"}
      strokeLinejoin={"round"}>
      {/* Center petal */}
      <path d={"M12 18c0 0-3-4-3-7.5C9 8 10.3 6.5 12 6.5s3 1.5 3 4C15 14 12 18 12 18z"} />
      {/* Left petal */}
      <path d={"M11.5 15.5C10 17.2 7 17 5.5 15c-1-1.5-.5-3.5 1-4.2s3.2.3 4 2.2"} />
      {/* Right petal */}
      <path d={"M12.5 15.5C14 17.2 17 17 18.5 15c1-1.5.5-3.5-1-4.2s-3.2.3-4 2.2"} />
      {/* Water ripple */}
      <path d={"M7 20.5q2.5-1.5 5 0 2.5 1.5 5 0"} />
    </g>
  </svg>
);

export default memo(LogoIcon);
