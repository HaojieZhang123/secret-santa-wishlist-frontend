import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

const Layout = () => {
    return (
        <div className="min-vh-100 d-flex flex-column">
            <Header />
            <main className="container flex-grow-1">
                <Outlet />
            </main>
            <footer className="bg-light py-3 mt-4 text-center">
                <div className="container">
                    <span className="text-muted small">Secret Santa Wishlist &copy; {new Date().getFullYear()}</span>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
