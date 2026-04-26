import KitchenIcon from '@mui/icons-material/Kitchen';
import SoapIcon from '@mui/icons-material/Wash';
import SkilletIcon from '@mui/icons-material/RestaurantMenu';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CategoryIcon from '@mui/icons-material/Category';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';

export const getCategoryConfig = (name: string | undefined) => {
    if (!name) return { icon: <CategoryIcon fontSize="small" sx={{ color: '#64748b' }} />, color: '#64748b' };
    const lower = name.toLowerCase();
    if (lower.includes('food') || lower.includes('groceries')) return { icon: <KitchenIcon fontSize="small" sx={{ color: '#16a34a' }} />, color: '#16a34a' };
    if (lower.includes('cleaning')) return { icon: <SoapIcon fontSize="small" sx={{ color: '#3b82f6' }} />, color: '#3b82f6' };
    if (lower.includes('kitchen')) return { icon: <SkilletIcon fontSize="small" sx={{ color: '#f97316' }} />, color: '#f97316' };
    if (lower.includes('laundry')) return { icon: <LocalLaundryServiceIcon fontSize="small" sx={{ color: '#a855f7' }} />, color: '#a855f7' };
    if (lower.includes('health') || lower.includes('medicine')) return { icon: <MedicalServicesIcon fontSize="small" sx={{ color: '#ef4444' }} />, color: '#ef4444' };
    if (lower.includes('personal')) return { icon: <FaceRetouchingNaturalIcon fontSize="small" sx={{ color: '#ec4899' }} />, color: '#ec4899' };
    return { icon: <CategoryIcon fontSize="small" sx={{ color: '#64748b' }} />, color: '#64748b' };
};
