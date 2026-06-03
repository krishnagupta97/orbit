import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { get, post, put } from "../../../service/networkHandler";
import {
  ORDER_BASE_URL,
} from "../../../service/endpoints";
import type {
  ApiResponse,
  ApiErrorLike,
  CartResponse,
  ItemGroup,
  LeadDetailsLoadError,
  LeadDetailsRouteParams,
  PlaceOrderPaymentMethod,
  PlaceOrderResult,
  PromoAction,
  PromoActionRequest,
} from "./type";
import { LeadPageHeader } from "./components/LeadPageHeader";
import { DeliveryDetailsCard } from "./components/DeliveryDetailsCard";
import { FinancialSummaryCard } from "./components/FinancialSummaryCard";
import { CouponInlineCard } from "./components/CouponInlineCard";
import { SenderDetailsForm } from "./components/SenderDetailsForm";
import { RecipientAddressForm } from "./components/RecipientAddressForm";
import { MessageCardForm } from "./components/MessageCardForm";
import { DeliveryPreferenceModal } from "./components/DeliveryPreferenceModal";
import { LeadDetailsSkeleton } from "../../../components/Skeleton";
import { DeliveryNotesCard } from "./components/DeliveryNotesCard";
import { MissingUserIdState } from "./components/MissingUserIdState";
import { PlaceOrderActions } from "./components/PlaceOrderActions";
import { PlaceOrderConfirmModal } from "./components/PlaceOrderConfirmModal";
import { LeadAlreadyConvertedState } from "./components/LeadAlreadyConvertedState";
import { LEAD_ALREADY_CONVERTED_ERROR_CODE } from "./static";

export const LeadDetails = () => {
  const { cartId } = useParams<LeadDetailsRouteParams>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const userId = searchParams.get("userId")?.trim() ?? "";

  const [leadDetails, setLeadDetails] = useState<CartResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<LeadDetailsLoadError | null>(null);
  const [isSavingLeadDetails, setIsSavingLeadDetails] = useState(false);

  const [isPromoUpdating, setIsPromoUpdating] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  const [submittingPaymentMethod, setSubmittingPaymentMethod] =
    useState<PlaceOrderPaymentMethod | null>(null);

  const [selectedGeoId, setSelectedGeoId] = useState("");
  const [deliveryPreferenceGroup, setDeliveryPreferenceGroup] =
    useState<ItemGroup | null>(null);
  const [showDeliveryNotes, setShowDeliveryNotes] = useState(true);
  const [confirmPaymentMethod, setConfirmPaymentMethod] =
    useState<PlaceOrderPaymentMethod | null>(null);

  const fetchLeadDetails = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setLoadError(null);
    try {
      const res = await get<ApiResponse<CartResponse>>(
        `${ORDER_BASE_URL}/abandoned-carts`,
        {
          params: { userId },
        },
      );
      if (res.success === false || res.data == null) {
        setLoadError({
          code: res.code ?? res.errorCode ?? null,
          message: res.message || "Load lead details failed",
        });
        setLeadDetails(null);
        return;
      }
      setLeadDetails(res.data);
      setSelectedGeoId(res.data.deliveryAddress?.geoId?.trim() ?? "");
    } catch (e: unknown) {
      const apiError = e as ApiErrorLike;
      setLoadError({
        code: apiError.code ?? apiError.errorCode ?? null,
        message:
          e instanceof Error ? e.message : "Failed to load lead details",
      });
      setLeadDetails(null);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const handleSaveLeadDetails = async () => {
    if (!userId || !leadDetails) return;
    setIsSavingLeadDetails(true);
    try {
      const res = await put<ApiResponse<CartResponse>>(
        `${ORDER_BASE_URL}/abandoned-carts`,
        {
          userId,
          senderInfo: leadDetails.senderInfo ?? {},
          messageCardInfo: leadDetails.messageCardInfo ?? {},
          addressId: leadDetails.addressId ?? undefined,
          geoId: cityGeoId,
          deliveryAddress: leadDetails.deliveryAddress
            ? {
                type: "STRUCTURED",
                userId,
                geoId: cityGeoId || leadDetails.deliveryAddress.geoId || "",
                firstName: leadDetails.deliveryAddress.firstName || "",
                lastName: leadDetails.deliveryAddress.lastName || "",
                contactPhone:
                  leadDetails.deliveryAddress.contactPhone ||
                  leadDetails.deliveryAddress.phone ||
                  "",
                dialCode: leadDetails.deliveryAddress.dialCode || "",
                label: leadDetails.deliveryAddress.label || "",
                address1: leadDetails.deliveryAddress.address1 || "",
                address2: leadDetails.deliveryAddress.address2 || "",
                city: leadDetails.deliveryAddress.city || "",
              }
            : undefined,
          isGift: false,
          keepSecret: false,
          specialInstructions: leadDetails.specialInstructions ?? undefined,
        },
      );
      if (res.success === false || res.data == null) {
        throw new Error(res.message || "Update lead details failed");
      }
      setLeadDetails(res.data);
      setSelectedGeoId(
        res.data.deliveryAddress?.geoId?.trim() ?? selectedGeoId,
      );
      toast.success("Lead details saved");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setIsSavingLeadDetails(false);
    }
  };

  const handlePromoAction = async (action: PromoAction) => {
    if (!userId) return;
    setIsPromoUpdating(true);
    try {
      const body: PromoActionRequest = {
        userId,
        geoId: cityGeoId,
        promoAction: action,
      };
      if (action === "APPLY") {
        const code = promoCode.trim();
        if (!code) {
          toast.warn("Enter a coupon code");
          return;
        }
        body.promoCode = code;
      }
      const res = await post<ApiResponse<CartResponse>>(
        `${ORDER_BASE_URL}/abandoned-carts/line-items`,
        body,
      );
      if (res.success === false || res.data == null) {
        throw new Error(res.message || "Promo failed");
      }
      setLeadDetails(res.data);
      if (action === "APPLY") setPromoCode("");
      toast.success(action === "APPLY" ? "Coupon applied" : "Coupon removed");
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Promo request failed");
    } finally {
      setIsPromoUpdating(false);
    }
  };

  const handlePlaceOrder = async (
    paymentMethodType: PlaceOrderPaymentMethod,
  ) => {
    if (!userId || !leadDetails) return;
    setSubmittingPaymentMethod(paymentMethodType);
    try {
      const res = await post<ApiResponse<PlaceOrderResult>>(
        `${ORDER_BASE_URL}/abandoned-carts/place-order`,
        {
          userId,
          paymentMethodType,
          paymentMethodId: null,
          senderInfo: leadDetails.senderInfo ?? {},
          messageCardInfo: leadDetails.messageCardInfo ?? {},
          specialInstructions: leadDetails.specialInstructions ?? undefined,
        },
      );
      if (res.success === false || res.data == null) {
        throw new Error(res.message || "Place order failed");
      }
      const msg = res.data.message ?? res.message ?? "Order submitted";
      toast.success(msg);
      if (paymentMethodType === "ONLINE" && res.data.paymentLinkUrl) {
        window.open(res.data.paymentLinkUrl, "_blank", "noopener,noreferrer");
      }
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Place order failed");
    } finally {
      setSubmittingPaymentMethod(null);
    }
  };

  const handleConfirmPlaceOrder = () => {
    if (!confirmPaymentMethod) return;
    const method = confirmPaymentMethod;
    setConfirmPaymentMethod(null);
    void handlePlaceOrder(method);
  };

  const handleDeliveryNotesChange = (specialInstructions: string) => {
    setLeadDetails((prev) =>
      prev
        ? {
            ...prev,
            specialInstructions,
          }
        : prev,
    );
  };

  useEffect(() => {
    void fetchLeadDetails();
  }, [fetchLeadDetails]);

  const cityGeoId = useMemo(
    () =>
      selectedGeoId.trim() || leadDetails?.deliveryAddress?.geoId?.trim() || "",
    [leadDetails?.deliveryAddress?.geoId, selectedGeoId],
  );

  if (!userId) {
    return (
      <MissingUserIdState
        onHomeClick={() => navigate("/")}
        onLeadsClick={() => navigate("/leads")}
      />
    );
  }

  if (loadError?.code === LEAD_ALREADY_CONVERTED_ERROR_CODE) {
    return (
      <LeadAlreadyConvertedState
        cartId={cartId}
        userId={userId}
        onHomeClick={() => navigate("/")}
        onLeadsClick={() => navigate("/leads")}
      />
    );
  }

  return (
    <div className="h-full px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
      <div className="w-full">
        <div className="mb-5 hidden md:mb-6 md:block">
          <Breadcrumbs
            items={[
              { label: "Home", onClick: () => navigate("/") },
              {
                label: "Leads",
                onClick: () => navigate("/leads"),
              },
              { label: `Cart #${cartId ?? "—"}` },
            ]}
          />
        </div>

        {loading && !leadDetails ? (
          <LeadDetailsSkeleton />
        ) : loadError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-900">
            {loadError.message}
          </div>
        ) : leadDetails ? (
          <>
            <LeadPageHeader
              cartId={leadDetails.cartId}
              itemCount={leadDetails.itemCount ?? 0}
              cartStatus={leadDetails.cartStatus}
              type={leadDetails.type}
              orderHash={leadDetails.orderHash}
              customerId={userId}
              salesChannel={leadDetails.salesChannel}
            />

            {/* Two-column lead details layout: main (~65%) + summary rail (~35%), fnp-style */}
            <div className="mx-auto mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,450px)] lg:items-start lg:gap-6">
              <div className="min-w-0 flex flex-col gap-0 [&>section+section]:mt-4 [&>section+section]:border-t [&>section+section]:border-slate-200 [&>section+section]:pt-4">
                <RecipientAddressForm
                  deliveryAddress={leadDetails.deliveryAddress}
                  onChangeAddress={(patch) => {
                    setLeadDetails((prev) => {
                      if (!prev) return prev;
                      return {
                        ...prev,
                        deliveryAddress: {
                          ...(prev.deliveryAddress ?? {}),
                          ...patch,
                        },
                      };
                    });
                    if (patch.geoId != null)
                      setSelectedGeoId(String(patch.geoId));
                  }}
                />

                <SenderDetailsForm
                  senderInfo={leadDetails.senderInfo ?? {}}
                  onChangeSender={(patch) =>
                    setLeadDetails((prev) =>
                      prev
                        ? {
                            ...prev,
                            senderInfo: {
                              ...(prev.senderInfo ?? {}),
                              ...patch,
                            },
                          }
                        : prev,
                    )
                  }
                />

                <DeliveryDetailsCard
                  itemGroups={leadDetails.itemGroups}
                  userId={userId}
                  geoId={cityGeoId}
                  currencyCode={leadDetails.currencyCode ?? "AED"}
                  onCartUpdated={(cart: CartResponse) => setLeadDetails(cart)}
                  onChangeDelivery={(group: ItemGroup) =>
                    setDeliveryPreferenceGroup(group)
                  }
                />

                <MessageCardForm
                  message={leadDetails.messageCardInfo?.message ?? ""}
                  onChange={(message) =>
                    setLeadDetails((prev) =>
                      prev
                        ? {
                            ...prev,
                            messageCardInfo: {
                              ...(prev.messageCardInfo ?? {}),
                              message,
                            },
                          }
                        : prev,
                    )
                  }
                />

                <DeliveryNotesCard
                  isOpen={showDeliveryNotes}
                  notes={leadDetails.specialInstructions ?? ""}
                  onToggle={() => setShowDeliveryNotes((value) => !value)}
                  onChange={handleDeliveryNotesChange}
                />
              </div>

              <aside className="min-w-0 flex flex-col gap-0 lg:sticky lg:top-4 lg:self-start [&>*:not(:first-child)]:mt-4 [&>*:not(:first-child)]:border-t [&>*:not(:first-child)]:border-slate-200 [&>*:not(:first-child)]:pt-4">
                <FinancialSummaryCard
                  priceBreakup={leadDetails.priceBreakup}
                  currencyCode={leadDetails.currencyCode ?? ""}
                />

                <CouponInlineCard
                  promoCode={promoCode}
                  appliedCouponCode={leadDetails.priceBreakup?.couponCode}
                  onPromoCodeChange={setPromoCode}
                  onApply={() => void handlePromoAction("APPLY")}
                  onRemove={() => void handlePromoAction("REMOVE")}
                  busy={isPromoUpdating}
                />

                <PlaceOrderActions
                  saving={isSavingLeadDetails}
                  submittingPaymentMethod={submittingPaymentMethod}
                  onSave={() => void handleSaveLeadDetails()}
                  onShowPlaceOrderConfirm={setConfirmPaymentMethod}
                />
              </aside>
            </div>

            <DeliveryPreferenceModal
              open={deliveryPreferenceGroup != null}
              onClose={() => setDeliveryPreferenceGroup(null)}
              userId={userId}
              geoId={cityGeoId}
              group={deliveryPreferenceGroup}
              onSaved={(c) => setLeadDetails(c)}
            />

            {confirmPaymentMethod ? (
              <PlaceOrderConfirmModal
                paymentMethodType={confirmPaymentMethod}
                submittingPaymentMethod={submittingPaymentMethod}
                onClose={() => setConfirmPaymentMethod(null)}
                onConfirm={handleConfirmPlaceOrder}
              />
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
};
