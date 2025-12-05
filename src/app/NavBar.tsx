"use client"
import Link from 'next/link';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { usePathname, useRouter, useSearchParams } from "next/navigation";
export default function NavBar() {

    const router = useRouter()  // for programatic navigation
    const pathname = usePathname()  // get pathname for active link styling
    const params = useSearchParams  // query params

  return (
    <Navbar bg="primary" variant="dark" sticky="top" expand="sm" collapseOnSelect>
        <Container>
            <Navbar.Brand as={Link} href="/">
                    NextJS 13.4 Image Gallery
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
                <Nav>
                    <Nav.Link as={Link} href="/static" active={pathname === "/static"} >
                        Static
                    </Nav.Link>

                    <Nav.Link as={Link} href="/dynamic" active={pathname === "/dynamic"} >
                        Dynamic
                    </Nav.Link>

                    <Nav.Link as={Link} href="/isr" active={pathname === "/isr"} >
                        ISR
                    </Nav.Link>

                    <NavDropdown title="Topics" id="topics-dropdown">

                        <NavDropdown.Item as={Link} href="/topics/health" active={pathname === "/topics/health"}>
                            Health
                        </NavDropdown.Item>

                        <NavDropdown.Item as={Link} href="/topics/fitness" active={pathname === "/topics/fitness"}>
                            Fitness
                        </NavDropdown.Item>

                        <NavDropdown.Item as={Link} href="/topics/coding" active={pathname === "/topics/coding"}>
                            Coding
                        </NavDropdown.Item>

                    </NavDropdown>  
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
  )
}
