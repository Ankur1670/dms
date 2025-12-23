// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#003087] text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">DMC</h2>
        <p>&copy; {new Date().getFullYear()} DMC. All rights reserved.</p>
      </div>
    </footer>
  );
}