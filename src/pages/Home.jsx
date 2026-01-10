import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="row">
            <div className="col-12">
                <h1 className="mb-4">My Wishlists</h1>
                {user ? (
                    <div className="alert alert-info">
                        User {user.username} logged in.
                        <br />
                        <button className="btn btn-success mt-2">Create New Wishlist</button>

                        {/* TODO: display user's wishlists */}
                    </div>
                ) : (
                    <div className="text-center py-5">
                        <h2>Welcome to Secret Santa Wishlist</h2>
                        <p className="lead">Please login or register to manage your wishlists.</p>
                        <Link to="/login" className="btn btn-primary btn-lg me-3">Login</Link>
                        <Link to="/register" className="btn btn-outline-secondary btn-lg">Register</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
