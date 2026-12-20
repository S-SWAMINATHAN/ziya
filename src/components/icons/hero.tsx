/*
 * Heroicon-named exports that render the ZiyaKart icon set, so pages can drop
 * '@heroicons/react' by changing only the import path.
 */
import * as Z from './ZiyaIcons';

type P = { className?: string; style?: React.CSSProperties; strokeWidth?: number };
type IconFn = (p: { className?: string; style?: React.CSSProperties; filled?: boolean }) => React.ReactElement;

const as = (Icon: IconFn, filled = false) => {
  const C = ({ className, style }: P) => <Icon className={className} style={style} filled={filled} />;
  return C;
};

export const make = as;

export const ArrowDownTrayIcon = as(Z.IconDownload);
export const ArrowLeftIcon = as(Z.IconArrowLeft);
export const ArrowPathIcon = as(Z.IconRefresh);
export const ArrowRightIcon = as(Z.IconArrowRight);
export const ArrowRightStartOnRectangleIcon = as(Z.IconLogout);
export const ArrowTopRightOnSquareIcon = as(Z.IconExternal);
export const AdjustmentsHorizontalIcon = as(Z.IconFilter);
export const BanknotesIcon = as(Z.IconRupee);
export const BellAlertIcon = as(Z.IconBell);
export const BoltIcon = as(Z.IconBagFast);
export const CameraIcon = as(Z.IconCamera);
export const ChatBubbleLeftEllipsisIcon = as(Z.IconHeartChat);
export const CheckBadgeIcon = as(Z.IconCheckCircle);
export const CheckCircleIcon = as(Z.IconCheckCircle);
export const CheckIcon = as(Z.IconCheck);
export const ChevronDownIcon = as(Z.IconChevronDown);
export const ChevronLeftIcon = as(Z.IconChevronLeft);
export const ChevronRightIcon = as(Z.IconChevronRight);
export const ChevronUpDownIcon = as(Z.IconChevronUpDown);
export const ChevronUpIcon = as(Z.IconChevronUp);
export const ClockIcon = as(Z.IconClock);
export const Cog6ToothIcon = as(Z.IconSettings);
export const CreditCardIcon = as(Z.IconCard);
export const CubeIcon = as(Z.IconParcel);
export const DocumentArrowDownIcon = as(Z.IconDownload);
export const EnvelopeIcon = as(Z.IconMail);
export const ExclamationTriangleIcon = as(Z.IconAlert);
export const EyeIcon = as(Z.IconEye);
export const EyeSlashIcon = as(Z.IconEyeOff);
export const FunnelIcon = as(Z.IconFilter);
export const GlobeAsiaAustraliaIcon = as(Z.IconGlobe);
export const HangerIcon = as(Z.IconHanger);
export const HeartIcon = as(Z.IconHeart);
export const HomeIcon = as(Z.IconHome);
export const InformationCircleIcon = as(Z.IconInfo);
export const ListBulletIcon = as(Z.IconList);
export const LockClosedIcon = as(Z.IconPetalLock);
export const MagnifyingGlassIcon = as(Z.IconSearch);
export const MapPinIcon = as(Z.IconPin);
export const MoonIcon = as(Z.IconMoon);
export const PencilIcon = as(Z.IconPencil);
export const PencilSquareIcon = as(Z.IconPencil);
export const PhoneIcon = as(Z.IconPhone);
export const PlusIcon = as(Z.IconPlus);
export const QuestionMarkCircleIcon = as(Z.IconHelp);
export const ShieldCheckIcon = as(Z.IconPetalLock);
export const ShieldExclamationIcon = as(Z.IconAlert);
export const ShoppingBagIcon = as(Z.IconBag);
export const SparklesIcon = as(Z.IconBow);
export const Squares2X2Icon = as(Z.IconGrid);
export const StarIcon = as(Z.IconStar);
export const TagIcon = as(Z.IconTag);
export const TrashIcon = as(Z.IconTrash);
export const TruckIcon = as(Z.IconParcel);
export const UserCircleIcon = as(Z.IconUser);
export const UserIcon = as(Z.IconUser);
export const XCircleIcon = as(Z.IconCloseCircle);
export const XMarkIcon = as(Z.IconClose);
