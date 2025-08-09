import React, { useState } from 'react'; // Import useState
import { useLocalSearchParams } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import BoxNavbar from '../../components/BoxNavbar';
import DeviceInfoCards from '../../components/DeviceInfoCard'; // Corrected import path for DeviceInfoCards
import TabNavigation from '../../components/TabNavigator'; // Import the TabNavigation component
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useWindowDimensions } from 'react-native';
export default function DeviceDetailScreen() {
  const { id } = useLocalSearchParams();
  const deviceId = typeof id === 'string' ? id : id?.[0];
 const { width } = useWindowDimensions();

  const isLargeScreen = width >= 768; 
  // State to manage the active tab
  const [activeTab, setActiveTab] = useState('Overview'); 

  const device = useSelector((state: RootState) =>
    state.devices.devices.find((d) => d.id === deviceId)
  );

  if (!device) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Device not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container }>
      <BoxNavbar title={device.name} />
      <View style={{paddingVertical : 0}}>
      <DeviceInfoCards device={device} />
      </View>
      
      <ScrollView contentContainerStyle={[styles.content ,{paddingHorizontal : isLargeScreen ? 120 : 0 }]}>
        {/* Reusable Info Card - This will always be visible */}
        {/* <DeviceInfoCards device={device} /> */}

        {/* Tab Navigation - Placed below the cards */}
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} device={device} />

        {/* Conditionally rendered content based on activeTab */}
        <View style={styles.tabContent }>
          {activeTab === 'Overview' && (
            <View>
              <Text style={styles.sectionTitle}>Location</Text>
              <Text style={styles.sectionValue}>{device.location.address}</Text>

              <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Last Update</Text>
              <Text style={styles.sectionValue}>{device.lastUpdate}</Text>
            </View>
          )}

          {activeTab === 'Tabular Data' && (
            <View>
              <Text style={styles.sectionTitle}>Tabular Data (Coming Soon!)</Text>
              {/* You would render your tabular data component here */}
            </View>
          )}

          {activeTab === 'Settings' && (
            <View>
              <Text style={styles.sectionTitle}>Device Settings (Coming Soon!)</Text>
              {/* You would render your device settings component here */}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },
  notFound: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
  content: {
    padding: 0,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#444',
  },
  sectionValue: {
    fontSize: 14,
    color: '#666',
  },
  tabContent: {
    marginTop: 20, // Add some spacing between tabs and content
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
});