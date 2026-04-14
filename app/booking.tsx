import { useRouter,useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text, View, TextInput } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native';

export default function BookingScreen(){
    const params = useLocalSearchParams();
    const router = useRouter();
    const center = Array.isArray(params.center) ? params.center[0] : params.center;
    const time = Array.isArray(params.time) ? params.time[0] : params.time;
    
    const [name, setName] = useState('');
    const [aadhar, setAadhar] = useState('');
    const [service, setService] = useState('');
    const [confirmed, setConfirmed] = useState(false)    
    const [token,setToken] = useState<number | null>(null)
    const [showServices, setShowServices] = useState(false)
    
    const services = ["Name Update", "Address Update", "Mobile Number Update", "Email Update","Biometic Update"];

//OTP Simulation and Booking Confirmation
    const [mobile, setMobile] = useState('')
    const [otp, setOtp] = useState('')
    const [generatedOtp, setGeneratedOtp]=useState('')
    const [otpVerified, setOtpVerified] = useState(false)

    const handleBooking = () => {
        if(!name || !aadhar || !service || !otpVerified){
            alert('Not Valid inputs, Please fill the details')
            return;
        }
            const generateToken = Math.floor(Math.random()*10000)
            setToken(generateToken)
            router.push({
                pathname:'/payment',
                params:{
                    center,
                    time,
                    name,
                    service,
                    token: generateToken
                }
            })
    }

//Booking Confirmation
 if (confirmed) {
        return (
            <View style={{backgroundColor:'white',flex:1, justifyContent:'center', alignItems:'center', padding:10, elevation:3, borderRadius:10}}>
            <Text style={{fontSize:22, fontWeight:'bold', marginBottom:20}}>Booking Confirmed </Text>
            <Text>Center: {center}</Text>
            <Text>Slot: {time}</Text>
            <Text>Name: {name}</Text>
            <Text>Service: {service}</Text>
            <Text style={{marginTop:10}}>Token: {token}</Text>
            </View>
        );
    }   

//Bookking Form
return (
  <ScrollView contentContainerStyle={{ padding: 20, backgroundColor: '#f5f5f5' }}>

    <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
      Booking Form
    </Text>

    {/* Personal Details */}
    <Text style={{ fontWeight: 'bold', marginTop: 10 }}>Name</Text>
    <TextInput
      placeholder="Enter Name"
      value={name}
      onChangeText={setName}
      style={{ borderWidth: 1, padding: 10, marginTop: 5, borderRadius: 8 }}
    />

    <Text style={{ fontWeight: 'bold', marginTop: 15 }}>Aadhaar</Text>
    <TextInput
      placeholder="Enter Aadhaar Number"
      value={aadhar}
      onChangeText={setAadhar}
      keyboardType="numeric"
      style={{ borderWidth: 1, padding: 10, marginTop: 5, borderRadius: 8 }}
    />

    {/* Mobile + OTP */}
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>

  <TextInput
    placeholder="Enter Mobile"
    value={mobile}
    onChangeText={setMobile}
    keyboardType="numeric"
    style={{borderWidth: 1,padding: 10,flex: 1,borderRadius: 8,marginRight: 10}}/>

   <TouchableOpacity
    onPress={() => {
      if (!mobile || mobile.length !== 10) {
        alert('Enter valid mobile number');
        return;
      }
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      alert(`OTP: ${otp}`);
    }}
    style={{backgroundColor: '#28a745',paddingHorizontal: 15,paddingVertical: 10,borderRadius: 8}}>
    <Text style={{ color: '#fff' }}>Send</Text>
    </TouchableOpacity>
</View>



    {/* OTP + Verify side by side */}
    <View style={{ flexDirection: 'row', marginTop: 10 }}>
      <TextInput
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          padding: 10,
          flex: 1,
          borderRadius: 8,
          marginRight: 10
        }}
      />

      <TouchableOpacity
        onPress={() => {
          if (otp === generatedOtp) {
            setOtpVerified(true);
            alert("OTP Verified");
          } else {
            alert("Wrong OTP, Try Again");
          }
        }}
        style={{
          backgroundColor: '#28a745',
          paddingHorizontal: 15,
          justifyContent: 'center',
          borderRadius: 8
        }}
      >
        <Text style={{ color: '#fff' }}>Verify</Text>
      </TouchableOpacity>
    </View>

    {/* Service Selection */}
    <Text style={{ marginTop: 20, fontWeight: 'bold' }}>Service</Text>
    <TouchableOpacity
    onPress={() => setShowServices(!showServices)}
    style={{borderWidth: 1,padding: 12,borderRadius: 8,marginTop: 8}}>
    <Text>
        {service ? service : "Select Service"}
    </Text>
    </TouchableOpacity>

    {showServices && (
    <View style={{borderWidth: 1,borderRadius: 8,marginTop: 5,backgroundColor: '#fff'}}>
        {services.map((item, index) => (
        <TouchableOpacity
            key={index}
            onPress={() => {
            setService(item);
            setShowServices(false);}}
            style={{padding: 12,borderBottomWidth: index !== services.length - 1 ? 1 : 0}}>
            <Text>{item}</Text>
        </TouchableOpacity>
        ))}
    </View>
    )}

    {/* Info */}
    <View style={{ marginTop: 20 }}>
      <Text>Center: {center}</Text>
      <Text>Slot: {time}</Text>
    </View>

    {/* Final Button */}
    <TouchableOpacity
      onPress={handleBooking}
      style={{
        backgroundColor: '#007BFF',
        padding: 15,
        borderRadius: 8,
        marginTop: 20,
        alignItems: 'center'
      }}
    >
      <Text style={{ color: '#fff', fontSize: 16 }}>Book Now</Text>
    </TouchableOpacity>

  </ScrollView>
)}