import { ColorPalette } from '../ColorPalette';

const ColorPaletteScreen = () => {
  return (
    <div className="min-h-screen bg-surface-100">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">
            Design System
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            A showcase of our color system and component styles
          </p>
        </div>

        {/* Navigation Pills */}
        <div className="flex justify-center space-x-4 mb-12">
          <button className="px-6 py-2 bg-primary-500 text-white rounded-full font-medium">
            Colors
          </button>
          <button className="px-6 py-2 bg-surface-200 text-secondary-600 rounded-full font-medium hover:bg-surface-300 transition-colors">
            Typography
          </button>
          <button className="px-6 py-2 bg-surface-200 text-secondary-600 rounded-full font-medium hover:bg-surface-300 transition-colors">
            Components
          </button>
        </div>

        {/* Main Content */}
        <div className="bg-white shadow-lg rounded-2xl">
          <ColorPalette />
        </div>

        {/* Usage Examples Section */}
        <div className="mt-16 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-secondary-900 mb-6">Real-World Examples</h2>
            
            {/* Todo Item Example */}
            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">Todo Item Styling</h3>
              
              <div className="space-y-4">
                {/* Incomplete Todo */}
                <div className="flex items-center space-x-4 p-4 border border-secondary-200 rounded-lg hover:bg-surface-100 transition-colors">
                  <input type="checkbox" className="h-5 w-5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"/>
                  <span className="text-secondary-700">Complete the design system</span>
                  <span className="ml-auto px-3 py-1 bg-warning-50 text-warning-700 text-sm rounded-full">In Progress</span>
                </div>

                {/* Complete Todo */}
                <div className="flex items-center space-x-4 p-4 border border-secondary-200 rounded-lg bg-surface-50">
                  <input type="checkbox" checked className="h-5 w-5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"/>
                  <span className="text-secondary-400 line-through">Set up the project</span>
                  <span className="ml-auto px-3 py-1 bg-success-50 text-success-700 text-sm rounded-full">Completed</span>
                </div>

                {/* Error Todo */}
                <div className="flex items-center space-x-4 p-4 border border-error-300 rounded-lg bg-error-50">
                  <input type="checkbox" className="h-5 w-5 rounded border-error-300 text-primary-600 focus:ring-primary-500"/>
                  <span className="text-error-700">Fix critical bug</span>
                  <span className="ml-auto px-3 py-1 bg-error-100 text-error-700 text-sm rounded-full">Urgent</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ColorPaletteScreen; 