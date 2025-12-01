import ThemeController from "./ThemeController";
const Navbar = ({ onToggle, sidebarOpen, onTheme, currentTheme }) => {
  return (
    <nav className="navbar fixed z-50 shadow-sm bg-base-300 w-full">
      <div className="navbar-start mx-2 px-2">
        <a href="#" className=" text-3xl font-bold">
          LenwyAPIs
        </a>
      </div>

      <div className="lg:flex navbar-center hidden">
        <ul className="menu menu-horizontal space-x-10">
          <li>
            <a href="#feature">Feature</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="#docs">Docs</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
        </ul>
      </div>

      <div className="navbar-end ">
        <ThemeController onTheme={onTheme} currentTheme={currentTheme} />

        <button className="hidden lg:block btn btn-ghost">Get Started</button>

        <div className="lg:hidden">
          <button
            type="button"
            className="btn btn-square btn-ghost"
            onClick={onToggle}
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            aria-expanded={!!sidebarOpen}
          >
            {sidebarOpen ? (
              // Close icon
              <svg
                className="fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
              >
                <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
              </svg>
            ) : (
              // Hamburger icon
              <svg
                className="fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
              >
                <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
