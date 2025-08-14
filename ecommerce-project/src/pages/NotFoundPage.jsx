import Header from '../components/Header';
import './NotFoundPage.css';

function NotFoundPage({ cart }) {
    return (
        <>
            <Header cart={cart} />
            <h1>404 NOT FOUND</h1>
        </>
    );
}

export default NotFoundPage;