import requests
import logging
from typing import Optional, Dict

logger = logging.getLogger(__name__)

class PostcodeService:
    """
    Service to lookup council information from UK postcodes
    Uses postcodes.io free API
    """
    
    def __init__(self):
        self.api_base = "https://api.postcodes.io/postcodes"
    
    def get_council_from_postcode(self, postcode: str) -> Dict[str, Optional[str]]:
        """
        Lookup council information from postcode
        Returns dict with council_name and council_area
        """
        try:
            # Clean postcode (remove spaces, convert to uppercase)
            clean_postcode = postcode.replace(" ", "").upper()
            
            # Call postcodes.io API
            response = requests.get(
                f"{self.api_base}/{clean_postcode}",
                timeout=5
            )
            
            if response.status_code == 200:
                data = response.json()
                
                if data.get('status') == 200 and data.get('result'):
                    result = data['result']
                    
                    # Extract council information
                    council_name = result.get('admin_district') or result.get('parliamentary_constituency')
                    council_area = result.get('region') or result.get('country')
                    
                    logger.info(f"✅ Found council for {postcode}: {council_name}, {council_area}")
                    
                    return {
                        'council_name': council_name,
                        'council_area': council_area,
                        'valid': True
                    }
                else:
                    logger.warning(f"⚠️ Invalid postcode: {postcode}")
                    return {
                        'council_name': None,
                        'council_area': None,
                        'valid': False,
                        'error': 'Invalid postcode'
                    }
            else:
                logger.error(f"❌ Postcode API error: {response.status_code}")
                return {
                    'council_name': None,
                    'council_area': None,
                    'valid': False,
                    'error': 'Unable to verify postcode'
                }
                
        except requests.exceptions.Timeout:
            logger.error(f"❌ Postcode API timeout for {postcode}")
            return {
                'council_name': None,
                'council_area': None,
                'valid': False,
                'error': 'Service timeout'
            }
        except Exception as e:
            logger.error(f"❌ Error looking up postcode {postcode}: {e}")
            return {
                'council_name': None,
                'council_area': None,
                'valid': False,
                'error': str(e)
            }

# Create singleton instance
postcode_service = PostcodeService()