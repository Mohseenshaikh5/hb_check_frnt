import React, { useState } from 'react';
import { View } from 'react-native';
import { TextInput, Button, Portal, Dialog } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';

const DatePickerInput = ({ label = "Select Date", date, setDate }) => {
    const [open, setOpen] = useState(false);

    return (
        <View>
            <TextInput
                label={label}
                value={date.toDateString()}
                onFocus={() => setOpen(true)}
                right={<TextInput.Icon icon="calendar" onPress={() => setOpen(true)} />}
                editable={false}
                style={{ backgroundColor: "#fff" }}
            />

            <Portal>
                <Dialog visible={open} onDismiss={() => setOpen(false)}>
                    <Dialog.Content>
                        <DatePicker
                            date={date}
                            onDateChange={setDate}
                            mode="date"
                            fadeToColor="none"
                        />
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button onPress={() => setOpen(false)}>Done</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View>
    );
};

export default DatePickerInput;
