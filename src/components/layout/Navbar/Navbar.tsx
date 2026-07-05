import { NavLink } from "react-router-dom";
import { Container } from "../../shared/Container";
import { FlexSpaceBetween } from "../../shared/Flex";
import { NavbarHolder, Logo, NavList, NavListItem } from "./Navbar.styles";
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <NavbarHolder>
            <Container>
                <FlexSpaceBetween>
                    <Logo>App for firefighters</Logo>

                    <NavList>
                        <NavListItem>
                            <NavLink to={"/"} 
                                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                            >Map</NavLink>
                        </NavListItem>
                        <NavListItem>
                            <NavLink to={"/user-guide"}
                                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                            >User Guide</NavLink>
                        </NavListItem>
                    </NavList>
                </FlexSpaceBetween>
            </Container>
        </NavbarHolder>
    )
}

export default Navbar;