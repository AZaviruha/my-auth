import Svg, { Path, Rect, type SvgProps } from 'react-native-svg';

export const IconCircleX = (props: SvgProps) => (
  <Svg width={20} height={20} fill="none" {...props}>
    <Rect
      width={16.667}
      height={16.667}
      x={1.667}
      y={1.667}
      fill="#BCC7CC"
      rx={8.333}
    />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M6.157 6.157c.31-.31.81-.31 1.12 0l6.566 6.566a.791.791 0 1 1-1.12 1.12L6.157 7.277a.792.792 0 0 1 0-1.12Z"
      clipRule="evenodd"
    />
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M13.843 6.157c.31.31.31.81 0 1.12l-6.566 6.566a.792.792 0 1 1-1.12-1.12l6.566-6.566c.31-.31.81-.31 1.12 0Z"
      clipRule="evenodd"
    />
  </Svg>
);
