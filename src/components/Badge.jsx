const tones = {
  blue: 'badge badge-blue',
  green: 'badge badge-green',
  orange: 'badge badge-orange',
  red: 'badge badge-red',
  gray: 'badge badge-gray',
}

export default function Badge({ tone = 'gray', children }) {
  return <span className={tones[tone] || tones.gray}>{children}</span>
}
