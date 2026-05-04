import Svg, { Path, type SvgProps } from 'react-native-svg';

export const IconCircleExclamation = (props: SvgProps) => (
  <Svg width={20} height={20} fill="none" {...props}>
    <Path
      stroke="#fff"
      strokeLinejoin="round"
      strokeWidth={1.96}
      d="M9.8 18.62c2.435 0 4.64-.987 6.237-2.583A8.792 8.792 0 0 0 18.62 9.8c0-2.436-.987-4.64-2.583-6.237A8.792 8.792 0 0 0 9.8.98c-2.436 0-4.64.987-6.237 2.583A8.792 8.792 0 0 0 .98 9.8c0 2.436.987 4.64 2.583 6.237A8.792 8.792 0 0 0 9.8 18.62Z"
    />
    <Path
      fill="#16191A"
      stroke="#fff"
      strokeWidth={0.45}
      d="M9.8 13.025a.776.776 0 1 1 0 1.551.776.776 0 0 1 0-1.551Z"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.8 5.8v5"
    />
  </Svg>
);
