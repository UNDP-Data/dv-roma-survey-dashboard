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
import { COUNTRIES } from '@/Constants';
import { DataExplorerEl } from './dataExplorerEl';

export const dataExplorer = () => {
  const { country } = Route.useSearch();
  const navigate = Route.useNavigate();
  const setCountry = (next?: string) =>
    navigate({
      to: '.',
      search: (prev: { country?: string }) => ({ ...prev, country: next }),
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
          value={{
            value: COUNTRIES.find((d) => d.isoCode === country)?.isoCode || 'MDA',
            label: COUNTRIES.find((d) => d.isoCode === country)?.name || 'Moldova',
          }}
          // biome-ignore lint/suspicious/noExplicitAny: Need to fix in the DS
          onChange={(d: any) => setCountry(d.value)}
          options={COUNTRIES.map((d) => ({ label: d.name, value: d.isoCode }))}
          showCheck
          size='base'
          variant='light'
          isSearchable={false}
        />
      </div>
      <Spacer size='4xl' />
      <H3 className='font-heading uppercase'>
        Data Explorer for {COUNTRIES.find((d) => d.isoCode === country)?.name || 'Moldova'}
      </H3>
      <Spacer size='2xl' />
      <DataExplorerEl country={COUNTRIES.find((d) => d.isoCode === country)?.isoCode || 'MDA'} />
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
