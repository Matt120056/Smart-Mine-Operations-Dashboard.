
INSERT INTO sensors (
    sensor_id,
    type,
    location,
    status,
    reading,
    needs_maintenance,
    description
)
VALUES
(
    'GAS-001',
    'Gas',
    'North Tunnel',
    'Online',
    42.5,
    false,
    'Gas monitoring sensor in the North Tunnel.'
),
(
    'TEMP-002',
    'Temperature',
    'Main Shaft',
    'Online',
    28.4,
    false,
    'Temperature monitoring sensor in the Main Shaft.'
),
(
    'AIR-003',
    'Air Quality',
    'Processing Area',
    'Online',
    65.0,
    true,
    'Air quality monitoring sensor in the Processing Area.'
);
