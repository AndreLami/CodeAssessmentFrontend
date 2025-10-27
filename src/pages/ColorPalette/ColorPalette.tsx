import React from 'react';

interface ColorSwatchProps {
  colorName: string;
  colorClass: string;
  textClass?: string;
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ colorName, colorClass, textClass = 'text-white' }) => (
  <div className={`${colorClass} p-4 rounded-lg shadow-md`}>
    <p className={`font-medium ${textClass}`}>{colorName}</p>
  </div>
);

const ColorPalette: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <h2 className="text-2xl font-bold mb-6">Color Palette</h2>
      
      {/* Primary Colors */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Primary Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ColorSwatch colorName="Primary 50" colorClass="bg-primary-50" textClass="text-primary-900" />
          <ColorSwatch colorName="Primary 200" colorClass="bg-primary-200" textClass="text-primary-900" />
          <ColorSwatch colorName="Primary 500" colorClass="bg-primary-500" />
          <ColorSwatch colorName="Primary 700" colorClass="bg-primary-700" />
          <ColorSwatch colorName="Primary 900" colorClass="bg-primary-900" />
        </div>
      </div>

      {/* Secondary Colors */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Secondary Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ColorSwatch colorName="Secondary 50" colorClass="bg-secondary-50" textClass="text-secondary-900" />
          <ColorSwatch colorName="Secondary 200" colorClass="bg-secondary-200" textClass="text-secondary-900" />
          <ColorSwatch colorName="Secondary 500" colorClass="bg-secondary-500" />
          <ColorSwatch colorName="Secondary 700" colorClass="bg-secondary-700" />
          <ColorSwatch colorName="Secondary 900" colorClass="bg-secondary-900" />
        </div>
      </div>

      {/* Accent Colors */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Accent Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <ColorSwatch colorName="Accent 50" colorClass="bg-accent-50" textClass="text-accent-900" />
          <ColorSwatch colorName="Accent 200" colorClass="bg-accent-200" textClass="text-accent-900" />
          <ColorSwatch colorName="Accent 500" colorClass="bg-accent-500" />
          <ColorSwatch colorName="Accent 700" colorClass="bg-accent-700" />
          <ColorSwatch colorName="Accent 900" colorClass="bg-accent-900" />
        </div>
      </div>

      {/* State Colors */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">State Colors</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <ColorSwatch colorName="Success" colorClass="bg-success-500" />
          <ColorSwatch colorName="Warning" colorClass="bg-warning-500" textClass="text-warning-900" />
          <ColorSwatch colorName="Error" colorClass="bg-error-500" />
        </div>
      </div>

      {/* Example Components */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Example Components</h3>
        <div className="space-y-4">
          {/* Buttons */}
          <div className="space-x-4">
            <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors">
              Primary Button
            </button>
            <button className="bg-secondary-500 hover:bg-secondary-600 text-white px-4 py-2 rounded-lg transition-colors">
              Secondary Button
            </button>
            <button className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2 rounded-lg transition-colors">
              Accent Button
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-100 p-4 rounded-lg border border-secondary-200">
              <h4 className="text-secondary-900 font-medium">Card Title</h4>
              <p className="text-secondary-600 mt-2">Card content with surface background.</p>
            </div>
            <div className="bg-primary-50 p-4 rounded-lg border border-primary-200">
              <h4 className="text-primary-900 font-medium">Primary Card</h4>
              <p className="text-primary-700 mt-2">Card with primary colors.</p>
            </div>
            <div className="bg-accent-50 p-4 rounded-lg border border-accent-200">
              <h4 className="text-accent-900 font-medium">Accent Card</h4>
              <p className="text-accent-700 mt-2">Card with accent colors.</p>
            </div>
          </div>

          {/* Alert Examples */}
          <div className="space-y-2">
            <div className="bg-success-50 border-l-4 border-success-500 p-4">
              <p className="text-success-700">Success message example</p>
            </div>
            <div className="bg-warning-50 border-l-4 border-warning-500 p-4">
              <p className="text-warning-700">Warning message example</p>
            </div>
            <div className="bg-error-50 border-l-4 border-error-500 p-4">
              <p className="text-error-700">Error message example</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPalette; 