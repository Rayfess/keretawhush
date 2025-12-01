const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className="drawer-side">
      <label
        htmlFor="my-drawer-2"
        aria-label="close sidebar"
        onClick={onClose}
        className="drawer-overlay"
      ></label>

      <ul
        className="menu bg-base-200 flex gap-4 min-h-full pt-20 w-80 p-4"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        <li className="mt-5">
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

        <button className="btn btn-outline w-42 rounded-md self-center ">
          Get Started
        </button>
      </ul>
    </div>
  );
};

export default Sidebar;
