import { useState, type FC } from 'react';
import './SidebarMenu.css';
import { AiOutlineClose } from 'react-icons/ai';
import { FaPlay } from 'react-icons/fa';

export type MenuItemType = {
  name: string;
  path?: string;
  children?: MenuItemType[];
};
type MenuItemProps = { item: MenuItemType };



const MenuItem: FC<MenuItemProps> = ({ item }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const hasChildren = item.children && item.children.length > 0;
  
    const handleClick = () => {
        if (hasChildren) setIsExpanded(!isExpanded)
        else console.log(`navigate to ${item.path || item.name}`)
    };

    return (
        <li className="menu-item">
            <div className="menu-item-content" onClick={handleClick}>
                <span>{item.name}</span>
                {hasChildren && (
                    <span className={`menu-arrow ${isExpanded ? 'expanded' : ''}`}>
                        <FaPlay/>
                    </span>
                )}
            </div>
            {hasChildren && (
                <ul className={`submenu ${isExpanded ? 'open' : ''}`}> 
                    {item.children?.map((child, index) => (
                        <MenuItem key={index} item={child} />
                    ))}
                </ul>
            )}
        </li>
  );
};


export type SidebarMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItemType[];
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  menuItems,
}) => {
  const sidebarClassName = `sidebar ${isOpen ? 'open' : ''}`;
  const handleSidebarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <nav className={sidebarClassName} onClick={handleSidebarClick}>
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button onClick={onClose} className="sidebar-close-btn" aria-label="Close menu">
            <AiOutlineClose/>
          </button>
        </div>
        <ul className="menu-list">
          {menuItems.map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </ul>
      </nav>
    </>
  );
};