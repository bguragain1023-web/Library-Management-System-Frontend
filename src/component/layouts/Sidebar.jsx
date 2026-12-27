import Stack from "react-bootstrap/Stack";
import { Link } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { SiWikibooks } from "react-icons/si";
import { TbStars } from "react-icons/tb";
import { RxPeople } from "react-icons/rx";
import { RiHistoryLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";

export const Sidebar = () => {
  return (
    <Stack gap={3}>
      <div className="p-2 d-flex flex-column">
        <Link className="sidebarLink" to="/user">
          <RxDashboard /> Dashboard
        </Link>
        <Link className="sidebarLink" to="/user/books">
          <SiWikibooks /> Books
        </Link>

        <Link className="sidebarLink" to="/user/review">
          <TbStars /> Review
        </Link>

        <Link className="sidebarLink" to="/user/all">
          <RxPeople /> All Users
        </Link>
        <Link className="sidebarLink" to="/user/borrow">
          <RiHistoryLine /> Borrow History
        </Link>
        <Link className="sidebarLink" to="/user/profile">
          <CgProfile /> Profile
        </Link>
      </div>
    </Stack>
  );
};
