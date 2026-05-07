import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

export default function LoginScreen({ onLogin, navigation }) {
  const [phone, setPhone] = useState('');

  const handleGetOtp = () => {
    // if (!phone || phone.length < 10) {
    //   alert('Please enter a valid mobile number');
    //   return;
    // }
    // navigation.navigate('OtpVerification');
    onLogin()
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF7F0" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#5E2B20" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Logo */}
        <View style={styles.logoSection}>
          {/* <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          /> */}
          <Text style={styles.loginTitle}>Login</Text>
          <Text style={styles.subtitle}>
            Enter your mobile number to proceed
          </Text>
        </View>

        {/* Input */}
        <View style={styles.inputRow}>
          <Text style={styles.countryCode}>+91</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="number-pad"
            placeholder="Enter mobile number"
            placeholderTextColor="#9B8F88"
            maxLength={10}
          />
        </View>
        <View style={styles.line} />

        {/* Get OTP Button */}
        <TouchableOpacity style={styles.otpButton} onPress={handleGetOtp}>
          <Text style={styles.otpButtonText}>Get OTP</Text>
        </TouchableOpacity>

        {/* OR Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.orText}>or</Text>
          <View style={styles.divider} />
        </View>

        {/* Login using Google */}
        <Text style={styles.loginUsingText}>Login using</Text>
        <TouchableOpacity style={styles.googleButton}>
          <Image
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Google_%22G%22_Logo.svg',
            }}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Google</Text>
        </TouchableOpacity>

        {/* Terms & Conditions */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our
          </Text>
          <Text style={styles.linkText}>
            Terms of Conditions, Privacy Policy, Promotions T&C,
          </Text>
          <Text style={styles.linkText}>and Nutrition Information.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  logo: {
    width: 140,
    height: 80,
    marginBottom: 8,
  },
  loginTitle: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#5E2B20',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#5E2B20',
    fontFamily: 'Poppins-Regular',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    width: '100%',
    marginTop: 20,
    marginBottom: 4,
  },
  countryCode: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#5E2B20',
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#2C1A10',
    paddingVertical: 6,
  },
  line: {
    height: 1,
    backgroundColor: '#BCAEA5',
    width: '100%',
    marginBottom: 24,
  },
  otpButton: {
    backgroundColor: '#5E2B20',
    borderRadius: 30,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  otpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#BCAEA5',
  },
  orText: {
    marginHorizontal: 8,
    color: '#5E2B20',
    fontFamily: 'Poppins-SemiBold',
  },
  loginUsingText: {
    color: '#5E2B20',
    fontFamily: 'Poppins-Regular',
    marginBottom: 12,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E0DB',
    elevation: 2,
  },
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  googleText: {
    fontFamily: 'Poppins-Medium',
    color: '#2C1A10',
    fontSize: 15,
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: 'Poppins-Regular',
    color: '#5E2B20',
    fontSize: 12,
  },
  linkText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#E4331F',
    fontSize: 12,
    textAlign: 'center',
  },
});


// import React, { useState, useEffect } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   Alert,
//   Dimensions,
// } from 'react-native';
// // Note: You must have these packages installed
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import DeviceInfo from 'react-native-device-info';

// const { width } = Dimensions.get('window');

// const LoginScreen = ({ onLogin, navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [rememberMe, setRememberMe] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [appVersion, setAppVersion] = useState('');

//   useEffect(() => {
//     const getVersion = async () => {
//       const version = DeviceInfo.getVersion();
//       setAppVersion(version);
//     };
//     getVersion();
//   }, []);

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validatePhone = (phone) => {
//     const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
//     return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
//   };

//   // This is the validation function
//   const handleLogin = () => {
//     if (!email.trim()) {
//       Alert.alert('Error', 'Please enter your email or phone number');
//       return;
//     }
//     if (!validateEmail(email) && !validatePhone(email)) {
//       Alert.alert('Error', 'Please enter a valid email or phone number');
//       return;
//     }
//     if (!password) {
//       Alert.alert('Error', 'Please enter your password');
//       return;
//     }
//     if (password.length < 6) {
//       Alert.alert('Error', 'Password must be at least 6 characters');
//       return;
//     }
//     // If all validations pass
//     Alert.alert('Success', 'Login successful!', [
//       { text: 'OK', onPress: () => navigation.navigate('Home') }
//     ]);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#FFF7F0" />
//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* Skip Button */}
//         <View style={styles.header}>
//           <TouchableOpacity 
//             style={styles.skipButton}
//             onPress={() => navigation.navigate('Home')}
//           >
//             <Text style={styles.skipText}>Skip</Text>
//           </TouchableOpacity>
//         </View>
 
//         {/* Logo Section */}
//         <View style={styles.logoSection}>
//           <View style={styles.logoCircle}>
//             <Text style={styles.logoIcon}>🍔</Text>
//           </View>
//           <Text style={styles.logoText}>Welcome back!</Text>
//           <Text style={styles.tagline}>Login to continue your order</Text>
//         </View>

//         {/* Login Form */}
//         <View style={styles.formSection}>
//           <Text style={styles.loginTitle}>Login</Text>
//           <View style={styles.inputContainer}>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter Email Or Phone"
//               placeholderTextColor="#999"
//               value={email}
//               onChangeText={setEmail}
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//             <TouchableOpacity style={styles.inputIcon}>
//               <Icon name="smartphone" size={20} color="#999" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.inputContainer}>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter Password"
//               placeholderTextColor="#999"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry={!showPassword}
//             />
//             <TouchableOpacity 
//               style={styles.inputIcon}
//               onPress={() => setShowPassword(!showPassword)}
//             >
//               <Icon name={showPassword ? "visibility" : "visibility-off"} size={20} color="#999" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.optionsRow}>
//             <TouchableOpacity 
//               style={styles.rememberMeContainer}
//               onPress={() => setRememberMe(!rememberMe)}
//             >
//               <View style={styles.checkboxContainer}>
//                 {rememberMe ? (
//                   <Icon name="check-box" size={20} color="#E4331F" />
//                 ) : (
//                   <Icon name="check-box-outline-blank" size={20} color="#999" />
//                 )}
//               </View>
//               <Text style={styles.rememberMeText}>Remember Me</Text>
//             </TouchableOpacity>
//             <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
//               <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
//             <Text style={styles.loginButtonText}>LOGIN</Text>
//           </TouchableOpacity>

//           <View style={styles.signUpSection}>
//             <Text style={styles.signUpText}>Don't Have an Account?</Text>
//             <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
//               <Text style={styles.signUpLink}>SIGN UP</Text>
//             </TouchableOpacity>
//           </View>

//           <Text style={styles.versionText}>v {appVersion}</Text>

//           <View style={styles.divider} />
//           <Text style={styles.loginWithText}>Login with</Text>

//           <View style={styles.socialButtonsContainer}>
//             <TouchableOpacity style={styles.socialButton}>
//               <FontAwesome name="apple" size={24} color="#000" />
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.socialButton}>
//               <FontAwesome name="facebook" size={24} color="#4267B2" />
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.socialButton}>
//               <FontAwesome name="google" size={24} color="#DB4437" />
//             </TouchableOpacity>
//           </View>

//           <Text style={styles.termsText}>
//             By tapping "Login" or "Login with Apple,{'\n'}Facebook or Google", you agree to our{' '}
//             <Text style={styles.linkText}>Privacy Policy</Text> and{' '}
//             <Text style={styles.linkText}>Terms and Conditions</Text>.
//           </Text>
//           <Text style={styles.contactText}>
//             Please feel free to <Text style={styles.linkText}>Contact Us</Text>.
//           </Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };
// export default LoginScreen;

// // --- (MODIFIED STYLES) ---
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF7F0', // Use brand background
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//   },
//   header: {
//     alignItems: 'flex-end',
//     paddingTop: 10,
//     paddingBottom: 20,
//   },
//   skipButton: {
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//   },
//   skipText: {
//     color: '#5E2B20', // Use brand color
//     fontSize: 16,
//     fontFamily: 'Poppins-Medium',
//   },
//   logoSection: {
//     alignItems: 'center',
//     marginBottom: 50,
//   },
//   logoCircle: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     backgroundColor: '#FFFFFF', // White circle
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 24,
//     elevation: 10,
//     shadowColor: '#5E2B20',
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//   },
//   logoIcon: {
//     fontSize: 60,
//   },
//   logoText: {
//     fontSize: 32,
//     fontFamily: 'Poppins-Bold',
//     color: '#222',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   tagline: {
//     fontSize: 16,
//     color: '#6B6B6B',
//     fontFamily: 'Poppins-Regular',
//     textAlign: 'center',
//   },
//   formSection: {
//     flex: 1,
//   },
//   loginTitle: {
//     fontSize: 28,
//     fontFamily: 'Poppins-Bold',
//     color: '#222',
//     marginBottom: 24,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 12,
//     marginBottom: 16,
//     paddingHorizontal: 16,
//     height: 56,
//     backgroundColor: '#fff',
//     // Modern card styling
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     fontFamily: 'Poppins-Regular',
//     color: '#000',
//   },
//   inputIcon: {
//     padding: 4,
//   },
//   optionsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 32,
//   },
//   rememberMeContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   checkboxContainer: {
//     marginRight: 8,
//   },
//   rememberMeText: {
//     fontSize: 14,
//     fontFamily: 'Poppins-Regular',
//     color: '#000',
//   },
//   forgotPasswordText: {
//     fontSize: 14,
//     fontFamily: 'Poppins-Regular',
//     color: '#E4331F', // Use brand color
//   },
//   loginButton: {
//     backgroundColor: '#5E2B20', // Use brand color
//     borderRadius: 12,
//     height: 56,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 32,
//     // Add shadow
//     elevation: 3,
//     shadowColor: '#E4331F',
//     shadowOpacity: 0.4,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 4 },
//   },
//   loginButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontFamily: 'Poppins-SemiBold',
//     letterSpacing: 1,
//   },
//   signUpSection: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   signUpText: {
//     fontSize: 14,
//     fontFamily: 'Poppins-Regular',
//     color: '#000',
//     marginBottom: 4,
//   },
//   signUpLink: {
//     fontSize: 14,
//     fontFamily: 'Poppins-SemiBold',
//     color: '#E4331F', // Use brand color
//   },
//   versionText: {
//     textAlign: 'center',
//     fontSize: 12,
//     fontFamily: 'Poppins-Regular',
//     color: '#8E8E93',
//     marginBottom: 30,
//   },
//   divider: {
//     height: 1,
//     backgroundColor: '#E5E5EA',
//     marginBottom: 30,
//   },
//   loginWithText: {
//     textAlign: 'center',
//     fontSize: 16,
//     fontFamily: 'Poppins-Medium',
//     color: '#000',
//     marginBottom: 20,
//   },
//   socialButtonsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     gap: 16,
//     marginBottom: 30,
//   },
//   socialButton: {
//     width: 60,
//     height: 60,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     // Modern card styling
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 5,
//     shadowOffset: { width: 0, height: 2 },
//   },
//   termsText: {
//     textAlign: 'center',
//     fontSize: 12,
//     fontFamily: 'Poppins-Regular',
//     color: '#8E8E93',
//     lineHeight: 18,
//     marginBottom: 20,
//   },
//   linkText: {
//     color: '#E4331F', // Use brand color
//     fontFamily: 'Poppins-Medium',
//   },
//   contactText: {
//     textAlign: 'center',
//     fontSize: 12,
//     fontFamily: 'Poppins-Regular',
//     color: '#8E8E93',
//     marginBottom: 20,
//   },
// });