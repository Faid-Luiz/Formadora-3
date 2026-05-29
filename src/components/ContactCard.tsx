import { View, Text } from 'react-native';

interface Props {
  name: string;
  phone: string;
  email: string;
}

export default function ContactCard({
  name,
  phone,
  email,
}: Props) {
  return (
    <View>
      <Text>{name}</Text>
      <Text>{phone}</Text>
      <Text>{email}</Text>
    </View>
  );
}