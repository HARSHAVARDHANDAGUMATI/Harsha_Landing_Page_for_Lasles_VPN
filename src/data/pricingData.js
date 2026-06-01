import freePlanImage from '../assets/Images/free plan.png'
import standardPlanImage from '../assets/Images/standard plan.png'
import premiumPlanImage from '../assets/Images/premium plan.png'

export const pricingPlans = [
  {
    id: 'free',
    name: 'Free Plan',
    price: 'Free',
    image: freePlanImage,
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'No Traffic Logs',
      'Works on All Devices',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    price: '$9',
    image: standardPlanImage,
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'Yes Traffic Logs',
      'Works on All Devices',
      'Connect Anyware',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: '$12',
    image: premiumPlanImage,
    features: [
      'Unlimited Bandwidth',
      'Encrypted Connection',
      'Yes Traffic Logs',
      'Works on All Devices',
      'Connect Anyware',
      'Get New Features',
    ],
  },
]
