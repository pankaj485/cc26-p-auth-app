const Profile = () => {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="mb-2">Profile</h1>
      <p className="text-neutral-400 text-sm mb-8">Your account information.</p>
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-8">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center text-2xl font-semibold text-primary">
            J
          </div>
          <div>
            <p className="font-semibold text-neutral-800">John Doe</p>
            <p className="text-sm text-neutral-400">john@example.com</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Full name
            </span>
            <span className="text-sm text-neutral-800">John Doe</span>
          </div>
          <div className="h-px bg-neutral-100" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Email
            </span>
            <span className="text-sm text-neutral-800">john@example.com</span>
          </div>
          <div className="h-px bg-neutral-100" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Member since
            </span>
            <span className="text-sm text-neutral-800">May 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Profile };
