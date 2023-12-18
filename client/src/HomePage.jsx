import { Container, Spinner, Button } from 'react-bootstrap';
import NavHeader from './NavbarComponents';
import { useNavigate } from "react-router-dom";
import './App.css'







function HomePage(props) {
    const navigate = useNavigate();

    return (
        <>
            <NavHeader user={props.user} logout={props.logout} />


            <Container>

               
            </Container>




        </>

    );
}

export { HomePage };