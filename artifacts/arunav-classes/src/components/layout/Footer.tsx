export function Footer() {
  return (
    <footer className="bg-foreground text-background py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-xl tracking-tight">Arunav Classes</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Arunav Classes. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#hero" className="hover:text-background transition-colors">Home</a>
            <a href="#courses" className="hover:text-background transition-colors">Courses</a>
            <a href="#contact" className="hover:text-background transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
