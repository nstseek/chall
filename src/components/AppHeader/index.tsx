import { Group, Title, ActionIcon, Container } from '@mantine/core';
import { IconBuildingBank, IconMoonStars } from '@tabler/icons-react';
import { useMantineColorScheme } from '@mantine/core';

export const AppHeader = () => {
  const { toggleColorScheme } = useMantineColorScheme();

  return (
    <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1b1e]">
      <Container size="xl" h={60}>
        <Group justify="space-between" h="100%">
          <Group gap="sm">
            <IconBuildingBank size={28} className="text-indigo-600 dark:text-indigo-400" />
            <Title order={1} size="h3" className="text-gray-900 dark:text-gray-100 hidden sm:block">Galactic Bank Administrator Interface</Title>
            <Title order={1} size="h4" className="text-gray-900 dark:text-gray-100 sm:hidden">Galactic Bank</Title>
          </Group>
          <ActionIcon
            variant="default"
            onClick={() => toggleColorScheme()}
            size="lg"
            aria-label="Toggle color scheme"
          >
            <IconMoonStars size={18} stroke={1.5} />
          </ActionIcon>
        </Group>
      </Container>
    </div>
  );
};
