import { createLazyRoute } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
// import { Button } from '@undp/design-system-react/Button';
import { DropdownSelect } from '@undp/design-system-react/DropdownSelect';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H3, H4, P } from '@undp/design-system-react/Typography';
import { useState } from 'react';
import { DataExplorerEl } from './dataExplorerEl';

export const dataExplorer = () => {
  const [selectedCountry, setSelectedCountry] = useState({
    label: 'Moldova',
    value: 'moldova',
  });
  return (
    <PageSection className='py-20'>
      <Breadcrumb variant='default'>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Data explorer</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Spacer size='4xl' />
      <P marginBottom='2xs' size='sm'>
        Select country
      </P>
      <div className='max-w-75 md:max-w-100'>
        <DropdownSelect
          color='blue'
          value={selectedCountry}
          // biome-ignore lint/suspicious/noExplicitAny: Need to fix in the DS
          onChange={(d: any) => setSelectedCountry(d)}
          options={[
            {
              label: 'Moldova',
              value: 'moldova',
            },
            {
              label: 'Georgia',
              value: 'georgia',
            },
            {
              label: 'Ukraine',
              value: 'ukraine',
            },
          ]}
          showCheck
          size='base'
          variant='light'
          isSearchable={false}
        />
      </div>
      <Spacer size='4xl' />
      <H3 className='font-heading uppercase'>Data Explorer for {selectedCountry.label}</H3>
      <Spacer size='2xl' />
      <DataExplorerEl country={selectedCountry.value} />
      <Spacer size='2xl' />
      <div className='flex w-full flex-col bg-surface p-6 md:p-10'>
        <H4 weight='bold'>Download Data</H4>
        <P size='lg' marginBottom='none'>
          Survey datasets and questionnaires will be available soon
        </P>
        {/*
        <Spacer size='2xl' />
        <Button variant='link' endIcon='download' padding='none' className='w-fit'>
          Download
        </Button>
          */}
      </div>
    </PageSection>
  );
};

export const Route = createLazyRoute('/data-explorer')({
  component: dataExplorer,
});
