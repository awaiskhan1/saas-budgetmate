import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const AppContext = React.createContext();

const Navbar = ({ user, onLogout }) => (
  <nav className="navbar">
    <div className="brand">BudgetMate</div>
    <ul className="menu">
      <li><Link to="/">Dashboard</Link></li>
      <li><Link to="/expenses">Expenses</Link></li>
      <li><Link to="/budgets">Budgets</Link></li>
      <li><Link to="/goals">Goals</Link></li>
      <li><Link to="/debt">Debt</Link></li>
      <li><Link to="/settings">Settings</Link></li>
    </ul>
    <div className="user">
      {user ? (
        <>
          <span>{user.name}</span>
          <button onClick={onLogout}>Logout</button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </div>
  </nav>
);

const Sidebar = ({ isOpen, onClose }) => (
  <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
    <ul>
      <li><Link to="/">Dashboard</Link></li>
      <li><Link to="/expenses">Expenses</Link></li>
      <li><Link to="/budgets">Budgets</Link></li>
      <li><Link to="/goals">Goals</Link></li>
      <li><Link to="/debt">Debt</Link></li>
      <li><Link to="/settings">Settings</Link></li>
    </ul>
  </aside>
);

const Card = ({ children, variant = 'default', onClick }) => (
  <div className={`card ${variant}`} onClick={onClick}>
    {children}
  </div>
);

const Button = ({ children, onClick, loading, disabled, variant = 'primary' }) => (
  <button 
    onClick={onClick} 
    disabled={disabled || loading}
    className={`btn btn-${variant} ${loading ? 'loading' : ''}`}
  >
    {loading ? 'Loading...' : children}
  </button>
);

const Input = ({ label, value, onChange, error, placeholder }) => (
  <div className="form-group">
    {label && <label>{label}</label>}
    <input value={value} onChange={onChange} placeholder={placeholder} className={error ? 'error' : ''} />
    {error && <span className="error-text">{error}</span>}
  </div>
);

const Select = ({ label, options, value, onChange }) => (
  <div className="form-group">
    {label && <label>{label}</label>}
    <select value={value} onChange={onChange} className="select">
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  </div>
);

const Modal = ({ isOpen, onClose, children }) => (
  <div className={`modal ${isOpen ? 'open' : ''}`}>
    <div className="modal-content">
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

const Table = ({ columns, data, onRowClick }) => (
  <table>
    <thead>
      <tr>{columns.map(col => <th key={col.accessor}>{col.header}</th>)}</tr>
    </thead>
    <tbody>
      {data.map(row => (
        <tr onClick={() => onRowClick(row)} key={row.id}>
          {columns.map(col => <td key={col.accessor}>{row[col.accessor]}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <div className="pagination">
    {currentPage > 1 && <button onClick={() => onPageChange(currentPage - 1)}>Previous</button>}
    {[...Array(totalPages)].map((_, i) => (
      <button key={i + 1} onClick={() => onPageChange(i + 1)}>{i + 1}</button>
    ))}
    {currentPage < totalPages && <button onClick={() => onPageChange(currentPage + 1)}>Next</button>}
  </div>
);

const Badge = ({ children, variant }) => (
  <span className={`badge badge-${variant}`}>{children}</span>
);

const Alert = ({ message, type, onClose }) => (
  <div className={`alert alert-${type}`}>
    {message}
    <button onClick={onClose}>X</button>
  </div>
);

const Tabs = ({ tabs, activeTab, onTabChange }) => (
  <div className="tabs">
    {tabs.map((tab, index) => (
      <button key={index} className={`tab ${activeTab === index ? 'active' : ''}`} onClick={() => onTabChange(index)}>
        {tab.label}
      </button>
    ))}
    <div className="tab-content">{tabs[activeTab].content}</div>
  </div>
);

const SearchBar = ({ value, onChange, placeholder }) => (
  <input 
    type="text" 
    value={value} 
    onChange={onChange} 
    placeholder={placeholder} 
    className="search-bar"
  />
);

const EmptyState = ({ icon, message, actionLabel, onAction }) => (
  <div className="empty-state">
    {icon && <img src={icon} alt="Empty" />}
    <p>{message}</p>
    {actionLabel && <button onClick={onAction}>{actionLabel}</button>}
  </div>
);

const LoadingSpinner = ({ size = 'full' }) => (
  <div className={`loading-spinner ${size}`}>
    Loading...
  </div>
);

const LandingPage = () => {
  return (
    <div className="landing-page">
      <h1>Welcome to BudgetMate</h1>
      <p>Manage your finances with ease.</p>
      <Link to="/dashboard"><Button variant="primary">Get Started</Button></Link>
      <div className="features-grid">
        {/* Feature cards */}
      </div>
    </div>
  );
};

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <Card variant="hover"><span>Total Budget: $5000</span></Card>
      <Card variant="hover"><span>Savings Goal: $2000</span></Card>
      {/* More stats and charts */}
    </div>
  );
};

const ListPage = ({ items, columns, onRowClick }) => {
  return (
    <div className="list-page">
      <SearchBar placeholder="Search..." />
      <Table columns={columns} data={items} onRowClick={onRowClick} />
      <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
    </div>
  );
};

const DetailPage = ({ item }) => {
  return (
    <div className="detail-page">
      <h2>{item.name}</h2>
      {/* Item details */}
    </div>
  );
};

const CreateEditPage = () => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate and submit form
  };

  return (
    <div className="create-edit-page">
      <h2>Create/Edit Item</h2>
      <form onSubmit={handleSubmit}>
        {/* Form fields */}
        <Button type="submit" variant="primary">Save</Button>
      </form>
    </div>
  );
};

const SettingsPage = () => {
  return (
    <div className="settings-page">
      <h1>Settings</h1>
      {/* Settings form */}
    </div>
  );
};

const ProfilePage = () => {
  return (
    <div className="profile-page">
      <h1>Profile</h1>
      {/* User profile */}
    </div>
  );
};

const NotFoundPage = () => {
  return (
    <div className="not-found-page">
      <EmptyState 
        icon="/404.png" 
        message="Page not found" 
        actionLabel="Go Home" 
        onAction={() => navigate('/')}
      />
    </div>
  );
};

const App = () => {
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const fetchItems = useCallback(async () => {
    // Simulate API call
    setTimeout(() => {
      setItems([
        { id: 1, name: 'Groceries', amount: 200 },
        { id: 2, name: 'Utilities', amount: 150 }
      ]);
    }, 500);
  }, []);

  const createItem = useCallback(async (item) => {
    // Simulate API call
    setTimeout(() => {
      setItems([...items, item]);
    }, 500);
  }, [items]);

  const updateItem = useCallback(async (id, updatedItem) => {
    // Simulate API call
    setTimeout(() => {
      setItems(items.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    }, 500);
  }, [items]);

  const deleteItem = useCallback(async (id) => {
    // Simulate API call
    setTimeout(() => {
      setItems(items.filter(item => item.id !== id));
    }, 500);
  }, [items]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return (
    <AppContext.Provider value={{ items, user, theme, notifications }}>
      <Router>
        <Navbar user={user} onLogout={() => setUser(null)} />
        <Sidebar isOpen={true} onClose={() => {}} />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/expenses" element={<ListPage items={items} columns={[{ header: 'Name', accessor: 'name' }, { header: 'Amount', accessor: 'amount' }]} onRowClick={(item) => navigate(`/expenses/${item.id}`)} />} />
          <Route path="/expenses/:id" element={<DetailPage item={items.find(item => item.id === parseInt(useParams().id))} />} />
          <Route path="/expenses/new" element={<CreateEditPage />} />
          <Route path="/budgets" element={<ListPage items={[]} columns={[{ header: 'Name', accessor: 'name' }, { header: 'Amount', accessor: 'amount' }]} onRowClick={(item) => navigate(`/budgets/${item.id}`)} />} />
          <Route path="/budgets/:id" element={<DetailPage item={items.find(item => item.id === parseInt(useParams().id))} />} />
          <Route path="/budgets/new" element={<CreateEditPage />} />
          <Route path="/goals" element={<ListPage items={[]} columns={[{ header: 'Name', accessor: 'name' }, { header: 'Amount', accessor: 'amount' }]} onRowClick={(item) => navigate(`/goals/${item.id}`)} />} />
          <Route path="/goals/:id" element={<DetailPage item={items.find(item => item.id === parseInt(useParams().id))} />} />
          <Route path="/goals/new" element={<CreateEditPage />} />
          <Route path="/debt" element={<ListPage items={[]} columns={[{ header: 'Name', accessor: 'name' }, { header: 'Amount', accessor: 'amount' }]} onRowClick={(item) => navigate(`/debt/${item.id}`)} />} />
          <Route path="/debt/:id" element={<DetailPage item={items.find(item => item.id === parseInt(useParams().id))} />} />
          <Route path="/debt/new" element={<CreateEditPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
};

export default App;