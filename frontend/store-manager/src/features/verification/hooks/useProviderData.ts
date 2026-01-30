import { refreshProviderData } from '@/integrations/providerData/api';
import { ProviderDataPlatform } from '@/integrations/providerData/types';

export const useProviderData = () => {
  const refreshProvider = async (userId: string, platform: ProviderDataPlatform) => {
    try {
      const response = await refreshProviderData(userId, platform)

      return response
    } catch (error) {
      console.error(error)
    }
  }

  return {
    refreshProvider,
  }
}
