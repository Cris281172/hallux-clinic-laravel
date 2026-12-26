import podiatryTreatment1Image from '../../assets/images/treatments/podiatry/treatment1.webp';
import podiatryTreatment2Image from '../../assets/images/treatments/podiatry/treatment2.webp';
import podiatryTreatment3Image from '../../assets/images/treatments/podiatry/treatment3.webp';
import podiatryTreatment4Image from '../../assets/images/treatments/podiatry/treatment4.webp';
import podiatryTreatment5Image from '../../assets/images/treatments/podiatry/treatment5.webp';
import podiatryTreatment6Image from '../../assets/images/treatments/podiatry/treatment6.webp';
import SEO from '../../components/page/SEO.jsx';
import SubpageHeader from '../../components/subpage-header.jsx';
import SubpageLayoutContainer from '../../components/subpage-layout-container.jsx';
import Tiles from '../../components/tiles.jsx';
import AppLayout from '../../layouts/app-layout.jsx';
import NotFound from '../notFound.jsx';

const ServiceCategoryList = ({ serviceType }) => {
    const serviceCategoryConfig = [
        {
            id: 'podolog',
            title: 'Usługi Podologiczne',
            text: 'Odkryj pełen zakres profesjonalnych zabiegów podologicznych. Specjalizuję się w terapii paznokci, usuwaniu brodawek wirusowych, pedicure medycznym i profilaktyce stopy cukrzycowej.',
            seo: {
                title: 'Podolog Łódź Retkinia - Zabiegi Podologiczne',
                description:
                    'Podolog na łódzkiej Retkini. Diagnostyka stóp, usuwanie odcisków i modzeli oraz terapia wrastających paznokci, onycholizy i grzybicy. Umów wizytę w Hallux Clinic.',
                url: '/uslugi/podolog',
            },
            tileItems: [
                {
                    text: 'Diagnostyka podologiczna',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'diagnostyka-podologiczna' }),
                    image: podiatryTreatment1Image,
                },
                {
                    text: 'Profilaktyka podologiczna',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'profilaktyka-podologiczna' }),
                    image: podiatryTreatment2Image,
                },
                {
                    text: 'Terapie problemów skórnych',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'terapie-problemow-skornych' }),
                    image: podiatryTreatment3Image,
                },
                {
                    text: 'Terapie problemów aparatu paznokciowego',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'terapie-problemow-aparatu-paznokciowego' }),
                    image: podiatryTreatment4Image,
                },
                {
                    text: 'Ortonyksja',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'ortonyksja' }),
                    image: podiatryTreatment5Image,
                },
                {
                    text: 'zabiegi uzupełniające',
                    url: route('service-item', { serviceType: 'podolog', categorySlug: 'zabiegi-uzupelniajace' }),
                    image: podiatryTreatment6Image,
                },
            ],
        },
    ];

    let currentConfig = serviceCategoryConfig.find((el) => el.id === serviceType);
    if (!currentConfig) {
        return <NotFound />;
    }
    const pageUrl = `https://hallux.clinic${currentConfig.seo.url}`;
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Strona główna', item: 'https://hallux.clinic/' },
            { '@type': 'ListItem', position: 2, name: 'Usługi', item: 'https://hallux.clinic/uslugi' },
            { '@type': 'ListItem', position: 3, name: currentConfig.title, item: pageUrl },
        ],
    };
    return (
        <AppLayout>
            <SEO
                title={currentConfig.seo.title}
                description={currentConfig.seo.description}
                url={currentConfig.seo.url}
                structuredData={structuredData}
            />
            <SubpageHeader title={currentConfig.title} text={currentConfig.text} />
            <SubpageLayoutContainer>
                <Tiles config={currentConfig.tileItems} />
            </SubpageLayoutContainer>
        </AppLayout>
    );
};

export default ServiceCategoryList;
