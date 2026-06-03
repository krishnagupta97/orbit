import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, LogOut } from "lucide-react";
import { useAppContext } from "../../contexts/AppContext";
import { Header } from "../../components/Header";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { ConfirmDialogBox } from "../../components/ConfirmDialogBox";
import { Selector } from "../../components/Selector";
import { ListCard } from "../../components/ListCard";
import { COUNTRIES } from "./static";

export const Settings = () => {
  const navigate = useNavigate();
  const { country, setCountry } = useAppContext();

  const [saved, setSaved] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const toggleLogoutModal = () => {
    setShowLogoutModal((prev) => !prev);
  };

  const handleConfirmLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("vendorId");
    localStorage.removeItem("vendorName");
    localStorage.removeItem("userName");
    localStorage.removeItem("expiresAt");

    navigate("/login");
  };

  const handleCountryChange = (newCountry: string) => {
    setCountry(newCountry);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="h-full min-h-screen px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => navigate("/") },
            { label: "Settings" },
          ]}
        />
      </div>
      <Header
        title="Settings"
        description="Manage your application preferences"
      >
        <div className="w-full sm:w-auto sm:shrink-0">
          <button
            type="button"
            onClick={toggleLogoutModal}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 shadow-sm transition-all duration-200 hover:bg-red-100 hover:shadow-md sm:w-auto sm:justify-start sm:py-2"
          >
            <LogOut size={18} aria-hidden />
            Logout
          </button>
        </div>
      </Header>

      <div className="mt-6 sm:mt-8">
        <ListCard>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0 flex-1">
              <div className="text-base font-semibold text-gray-900">
                Country
              </div>
              <p className="mt-0.5 text-sm leading-snug text-gray-500">
                Select your default country for filtering and data display
              </p>
            </div>
            <div className="flex min-w-0 w-full flex-col gap-2 sm:w-auto sm:flex-none sm:flex-row sm:items-center sm:gap-3">
              <Selector
                options={COUNTRIES}
                value={country}
                onChange={(value) => {
                  if (value) {
                    handleCountryChange(value);
                  }
                }}
                placeholder="Select Country"
                className="w-full sm:min-w-[220px]"
                minWrapperClass="min-w-0 sm:min-w-[220px]"
              />
              {saved ? (
                <div
                  className="flex shrink-0 items-center justify-center text-green-600 sm:justify-end"
                  aria-live="polite"
                >
                  <Check size={18} strokeWidth={3} aria-hidden />
                  <span className="sr-only">Saved</span>
                </div>
              ) : null}
            </div>
          </div>
        </ListCard>
      </div>

      {/* Logout Confirmation Dialog */}
      <ConfirmDialogBox
        isOpen={showLogoutModal}
        onClose={toggleLogoutModal}
        title="Confirm Logout"
        message="Are you sure you want to logout? You will need to login again to access the application."
        icon="default"
        primaryButton={{
          text: "Logout",
          variant: "danger",
          onClick: handleConfirmLogout,
        }}
        secondaryButton={{
          text: "Cancel",
          variant: "secondary",
          onClick: toggleLogoutModal,
        }}
      />
    </div>
  );
};
