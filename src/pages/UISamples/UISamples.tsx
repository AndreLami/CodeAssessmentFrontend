import React, { useState } from 'react';

// Main Examples Component
const UISamples: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">DaisyUI Examples</h1>
      
      <ButtonExamples />
      <CardExamples />
      <AlertExamples />
      <BadgeExamples />
      <TabExamples />
      <ProgressExamples />
      <RatingExamples />
      <TableExamples />
    </div>
  );
};

export default UISamples; 

// Button Examples Component
const ButtonExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
    <div className="flex flex-wrap gap-4">
      <button className="btn">Default</button>
      <button className="btn btn-primary">Primary</button>
      <button className="btn btn-secondary">Secondary</button>
      <button className="btn btn-accent">Accent</button>
      <button className="btn btn-ghost">Ghost</button>
      <button className="btn btn-link">Link</button>
    </div>
  </div>
);

// Card Examples Component
const CardExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Cards</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="card bg-base-100 shadow-xl">
        <figure><img src="https://daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.jpg" alt="Shoes" /></figure>
        <div className="card-body">
          <h2 className="card-title">Card title</h2>
          <p>This is a sample card with some content.</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Action</button>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Card title</h2>
          <p>This is a sample card with some content.</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Action</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Alert Examples Component
const AlertExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Alerts</h2>
    <div className="flex flex-col gap-4">
      <div className="alert alert-info">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>This is an info alert</span>
      </div>
      <div className="alert alert-success">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>This is a success alert</span>
      </div>
      <div className="alert alert-warning">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        <span>This is a warning alert</span>
      </div>
      <div className="alert alert-error">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span>This is an error alert</span>
      </div>
    </div>
  </div>
);

// Badge Examples Component
const BadgeExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Badges</h2>
    <div className="flex flex-wrap gap-4">
      <div className="badge">Default</div>
      <div className="badge badge-primary">Primary</div>
      <div className="badge badge-secondary">Secondary</div>
      <div className="badge badge-accent">Accent</div>
      <div className="badge badge-ghost">Ghost</div>
    </div>
  </div>
);

// Tab Examples Component
const TabExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Tabs</h2>
    <div className="tabs tabs-boxed">
      <a className="tab tab-active">Tab 1</a>
      <a className="tab">Tab 2</a>
      <a className="tab">Tab 3</a>
    </div>
  </div>
);

// Progress Examples Component
const ProgressExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Progress</h2>
    <progress className="progress w-full"></progress>
    <progress className="progress progress-primary w-full"></progress>
    <progress className="progress progress-secondary w-full"></progress>
    <progress className="progress progress-accent w-full"></progress>
    <progress className="progress progress-info w-full"></progress>
    <progress className="progress progress-success w-full"></progress>
    <progress className="progress progress-warning w-full"></progress>
    <progress className="progress progress-error w-full"></progress>
  </div>
);

// Rating Examples Component
const RatingExamples: React.FC = () => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4">Rating</h2>
    <div className="rating">
      <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
      <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" checked />
      <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
      <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
      <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" />
    </div>
  </div>
);

// Table Examples Component
const TableExamples: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const sampleData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Admin' },
    { id: 6, name: 'Diana Ross', email: 'diana@example.com', role: 'Editor' },
    { id: 7, name: 'Edward Stark', email: 'edward@example.com', role: 'User' },
    { id: 8, name: 'Fiona Green', email: 'fiona@example.com', role: 'Admin' },
    { id: 9, name: 'George White', email: 'george@example.com', role: 'User' },
    { id: 10, name: 'Helen Black', email: 'helen@example.com', role: 'Editor' },
  ];

  const totalPages = Math.ceil(sampleData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = sampleData.slice(startIndex, endIndex);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Table with Pagination</h2>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>
                  <div className="badge badge-outline">{item.role}</div>
                </td>
                <td>
                  <button className="btn btn-sm btn-ghost">Edit</button>
                  <button className="btn btn-sm btn-ghost text-error">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Controls */}
      <div className="flex justify-center mt-4">
        <div className="join">
          <button 
            className="join-item btn" 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            «
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`join-item btn ${currentPage === page ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button 
            className="join-item btn" 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
};