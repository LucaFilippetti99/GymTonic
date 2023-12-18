import { Navbar, Container,  Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function NavHeader(props) {
    const navigate = useNavigate();

    const name = props.user && props.user.name;

    const navbarStyle = {
        position: 'fixed',
        display: 'flex',
        top: 0,
        left: 0,
        width: '100%',
        justifyContent: 'center',
        zIndex: 1000,
    };

    const contentContainerStyle = {
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '60px', // Altezza della Navbar per evitare sovrapposizioni
    };

    const contentStyle = {
        width: '100%',
        /* Altri stili per il contenuto, se necessario */
    };

    return (
        <div>
        <Navbar bg='primary' variant='dark' style={navbarStyle}>
            <Container fluid>
                <Navbar.Brand className='fs-2'>Gym Tonic</Navbar.Brand>
                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                    {name ? (
                        <Navbar.Text className='fs-5'>
                            {"Signed in as: " + name}
                        </Navbar.Text>
                    ) : (
                        <Button className='mx-2' variant='info' onClick={() => navigate('/login')}>Login</Button>
                    )}
                    {name && (
                        <Button className='mx-2' variant='danger' onClick={props.logout}>Logout</Button>
                    )}
                </Navbar.Collapse>
            </Container>
        </Navbar>
        <div style={contentContainerStyle}>
            <div style={contentStyle}>
                Qui ci sarà il contenuto della pagina
            </div>
        </div>
    </div>
    );
}

export default NavHeader;