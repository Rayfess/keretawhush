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
        className="menu bg-base-200 min-h-full w-80 p-4"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        <li>
          <a>Feature</a>
        </li>
        <li>
          <a>Contact</a>
        </li>
        <li>
          <a>Docs</a>
        </li>
        <li>
          <a>FAQ</a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
