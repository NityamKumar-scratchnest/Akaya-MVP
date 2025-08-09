import React from 'react';
import { View } from 'react-native';
import { LineChart, Grid } from 'react-native-svg-charts';

const LineChartExample = () => {
  const data = [50, 10, 40, 95, 85];

  return (
    <View style={{ height: 200 }}>
      <LineChart
        style={{ height: 200 }}
        data={data}
        svg={{ stroke: 'green' }}
        contentInset={{ top: 20, bottom: 20 }}
      >
        <Grid />
      </LineChart>
    </View>
  );
};

export default LineChartExample;
