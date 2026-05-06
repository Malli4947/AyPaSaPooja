import { View, Text, StatusBar,Image } from 'react-native'
import React from 'react'
import Mycartstyles from '../Cart/Mycartstyles'


const Mycart = () => {
  return (
    <View>
      <StatusBar barStyle="dark-content" hidden={false} backgroundColor="#F77C00" translucent={true} />
      <View style={Mycartstyles.Header}>
        <Image source={require('../Assets/leftarrow.png')} style={Mycartstyles.arrow} />
        <Text style={Mycartstyles.Text}>My Cart</Text>
      </View>
      <View>
        <Text>Deliver to</Text>
      </View>
    </View>
  )
}

export default Mycart