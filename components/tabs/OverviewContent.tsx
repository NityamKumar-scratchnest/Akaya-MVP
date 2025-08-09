import React from 'react'
import { View, Text } from 'react-native'          // ✅ Correct source
import { ActivityIcon } from 'lucide-react-native' // ✅ Optional icon import
import CustomMapView from '../ui/CustomMapView'

import HistoryChart from '../graphs/HistoryChart'
import DeviceInfoTabs from '../DeviceInfoTabs'
// import CustomMapView from '../ui/UnifiedMapView'
// import SensorChart from '../deviceDetails/DeviceDetailCard'

function OverviewContent() {
  return (
    <View>

      
      {/* <Text>Hello World</Text>  */}
      <DeviceInfoTabs/>
      {/* <ActivityIcon color="black" size={24} /> */}
      {/* <SensorChart/>
      <CustomMapView/> */}
      {/* <HistoryChart/> */}
      {/* <CustomMapView/> */}
    </View>
  )
}

export default OverviewContent
