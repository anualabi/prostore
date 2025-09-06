export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="flex justify-center p-5 capitalize">
        {currentYear}. All rights reserved.
      </div>
    </footer>
  );
}
