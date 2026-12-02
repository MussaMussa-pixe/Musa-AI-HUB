import { Link } from 'react-router-dom';

export default function CtaBanner({ title = 'Have an idea? Let’s build it with AI.', text = 'Tell us about your project and we’ll get back to you promptly.' }) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="reveal relative overflow-hidden rounded-xl bg-navy-deep px-8 py-14 text-center md:px-16">
          <div className="grid-bg absolute inset-0" aria-hidden="true" />
          <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-electric-blue/30 blur-[100px]" aria-hidden="true" />
          <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-cyan-accent/25 blur-[100px]" aria-hidden="true" />
          <div className="relative">
            <h2 className="font-headline text-3xl font-bold text-on-navy-deep md:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-navy-muted">{text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">Start a Project</Link>
              <Link to="/projects" className="btn-ghost">See Our Work</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
