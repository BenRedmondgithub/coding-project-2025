import GooeyNav from './GooeyNav';

const items = [
  { label: 'Home', href: '#' },
  { label: 'Work', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' }
];

const Navbar = () => {
  return (
    <nav className="flex justify-center w-full py-8">
      <GooeyNav
        items={items}
        initialActiveIndex={0}
        theme="dark"
        size="lg"
        frame
        particleCount={9}
        spread={25}
        animationTime={600}
        timeVariance={300}
        gooeyness={0.5}
        wobble={0.5}
        hoverEffect
        onChange={(index, item) => console.log(index, item.label)}
      />
    </nav>
  )
}

export default Navbar